import { createServer } from 'node:http'
import send from 'send'
import { neonAuth } from './neon-auth.mjs'

const authenticate = neonAuth()
const port = Number(process.env.PORT || 8080)
const host = process.env.HOST || '127.0.0.1'

createServer((req,res) => authenticate(req,res,()=>{
  if (!['GET','HEAD'].includes(req.method)) {
    res.writeHead(405,{Allow:'GET, HEAD'}).end()
    return
  }
  const path = req.url.split('?')[0]
  send(req,path,{root:'_site',dotfiles:'deny',cacheControl:false})
    .on('error',error=>{
      res.statusCode = error.statusCode || 500
      res.end('Unable to serve this resource.')
    })
    .pipe(res)
})).listen(port,host,()=>console.log('Wiki listening on '+host+':'+port))
