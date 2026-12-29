import { existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

import { wikiStore } from './wiki-store.mjs'
import { wikiRoute } from './wiki-routes.mjs'
import { mcp } from './mcp.mjs'
import { randomBytes } from 'node:crypto'
import { handleAuthRequest, createAuthServer, NEON_AUTH_SESSION_COOKIE_NAME } from '@neon/auth/server'

// The SDK requires a signing key. We discard its optional session cache and
// always validate the managed token with Neon, so no shared cache key is needed.
const cookieSecret = randomBytes(32).toString('hex')
const unavailable = error => error?.status >= 500 || error?.status === 429

const publicPaths = new Set([
  '/oauth/login/', '/oauth/consent/', '/js/oauth.js',
  '/login/', '/css/app.css', '/js/chrome/theme.js', '/js/chrome/login.js',
  '/logo.svg', '/logo-color.svg', '/favicon.svg', '/apple-touch-icon.png',
  '/images/footer-bg-1200.webp', '/images/footer-bg-2400.webp',
  ...['book','medium','bold','book-italic','bold-italic'].map(name => '/fonts/gotham-'+name+'.woff2')
])

function settings() {
  const local = existsSync('.env.local') ? parseEnv(readFileSync('.env.local','utf8')) : {}
  return {
    database: process.env.DATABASE_URL ?? local.DATABASE_URL,
    base: process.env.NEON_AUTH_BASE_URL ?? local.NEON_AUTH_BASE_URL,
    site: process.env.SITE_URL || 'http://localhost:8080'
  }
}

function destination(value) {
  if (!value || !/^\/(?!\/)/.test(value) || /[\\\s]/.test(value)) return '/'
  const url = new URL(value,'https://wiki.invalid')
  if (url.pathname.startsWith('//') || url.pathname.startsWith('/login')) return '/'
  return url.pathname + url.search
}

async function readForm(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 8192) return null
    chunks.push(chunk)
  }
  return new URLSearchParams(Buffer.concat(chunks).toString())
}

export function neonAuth({base,site,database,store=wikiStore(database)} = settings()) {
  const origin = new URL(site).origin
  const secure = origin.startsWith('https:')
  const local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  const name = secure ? '__Host-wiki_session' : 'wiki_session'
  const cookie = value => name+'='+value+'; HttpOnly; Path=/; SameSite=Lax'+
    (secure ? '; Secure' : '') + (value ? '' : '; Max-Age=0')

  const handleMcp = mcp({base,site,articles:store?.articles})
  return (req,res,next) => handleMcp(req,res,()=>wiki(req,res,next))

  async function wiki(req,res,next) {
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('Vary','Cookie')
    res.setHeader('Referrer-Policy','same-origin')
    res.setHeader('X-Frame-Options','DENY')
    const respond = (code,message) => {
      res.statusCode = code
      res.end(message)
    }
    const redirect = path => {
      res.setHeader('Location',path)
      respond(303,'')
    }
    const path = req.url.split('?')[0]
    if (path.startsWith('/oauth/')) {
      res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'none'")
      res.setHeader('Referrer-Policy','no-referrer')
    }
    const read = ['GET','HEAD'].includes(req.method)
    if (read && publicPaths.has(path)) return next()
    if (read && path === '/login') return redirect('/login/')
    if (!base?.startsWith('https://') || (!secure && !local)) return respond(503,'Authentication unavailable.')
    const token = req.headers.cookie?.split(/;\s*/).find(c=>c.startsWith(name+'='))?.slice(name.length+1)
    try {
      // Bind each SDK client to one request. Never forward unrelated cookies.
      let issuedToken
      const auth = createAuthServer({
        baseUrl: base,
        cookieSecret,
        context: () => ({
          getOrigin: () => origin,
          getFramework: () => 'node',
          getHeader: key => req.headers[key.toLowerCase()] ?? null,
          getCookies: () => token && !path.startsWith('/login/') ? NEON_AUTH_SESSION_COOKIE_NAME+'='+token : '',
          setCookie(key,value) {
            if (key === NEON_AUTH_SESSION_COOKIE_NAME) issuedToken = encodeURIComponent(value)
          }
        })
      })
      const editing = (req.method==='POST' && path==='/wiki/') ||
        req.method==='PUT' && (path.startsWith('/wiki/') || path==='/favorites/')
      if (editing && req.headers.origin!==origin) return respond(403,'Invalid origin.')
      if (editing && req.headers['content-type']?.split(';')[0]!=='application/json') return respond(415,'Expected JSON.')
      if (!read && !editing) {
        if (req.method !== 'POST' || !['/login/','/logout','/login/request-code','/login/reset-password'].includes(path)) return respond(405,'Method not allowed.')
        if (req.headers.origin !== origin) return respond(403,'Invalid origin.')
        if (path === '/logout') {
          res.setHeader('Set-Cookie',cookie(''))
          if (token) {
            const {error} = await auth.signOut()
            if (error && error.status !== 401) throw new Error('Sign-out failed')
          }
          return redirect('/login/')
        }
        if (!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return respond(415,'Expected a form.')
        const form = await readForm(req)
        const email = form?.get('email')?.trim()
        const password = form?.get('password')
        if (path !== '/login/') {
          if (!/^[^@\s]+@watermission\.org$/i.test(email)) return respond(400,'Use your Water Mission email.')
          if (path === '/login/request-code') {
            // The server SDK does not expose forgetPassword.emailOtp as a named method.
            const result = await handleAuthRequest(base.replace(/\/$/,''),new Request(origin,{
              method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
              body:JSON.stringify({email})
            }),'forget-password/email-otp')
            if (result.status === 429 || result.status >= 500) return respond(503,'Try again later.')
            return respond(204)
          }
          const otp = form.get('otp')?.trim()
          if (!otp || !password || password !== form.get('confirm')) return respond(400,'Check your entries.')
          const {error,data} = await auth.emailOtp.resetPassword({email,otp,password})
          if (unavailable(error)) return respond(503,'Try again later.')
          if (error || !data?.success) return respond(400,'Reset failed.')
          res.setHeader('Set-Cookie',cookie(''))
          return respond(204)
        }
        const target = destination(new URL(req.url,origin).searchParams.get('next'))
        const failed = '/login/?error=1&next='+encodeURIComponent(target)
        if (!email || !password) return redirect(failed)
        const {error} = await auth.signIn.email({email,password})
        if (unavailable(error)) return respond(503,'Neon Auth unavailable. Please try again.')
        if (error || !issuedToken) return redirect(failed)
        res.setHeader('Set-Cookie',cookie(issuedToken))
        return redirect(target)
      }

      if (token) {
        const {data,error} = await auth.getSession()
        if (error && error.status !== 401) throw new Error('Session unavailable')
        if (data?.session && Date.parse(data.session.expiresAt) > Date.now()) {
          if (data.user?.emailVerified === true && /@watermission\.org$/i.test(data.user.email)) {
            if (issuedToken) res.setHeader('Set-Cookie',cookie(issuedToken))
            return wikiRoute(req,res,next,store,origin,data.user)
          }
          res.setHeader('Set-Cookie',cookie(''))
          if (editing) return respond(403,'Access denied.')
          return redirect('/login/?denied=1')
        }
        res.setHeader('Set-Cookie',cookie(''))
      }
      if (editing) return respond(401,'Sign in required.')
      if (path.endsWith('/') || req.headers['sec-fetch-mode'] === 'navigate') {
        return redirect('/login/?next='+encodeURIComponent(destination(req.url)))
      }
      return respond(401,'Sign in required.')
    } catch {
      return respond(503,'Neon Auth is unavailable. Please try again.')
    }
  }
}
