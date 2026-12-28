import { createAuthClient } from '@neon/auth'

const status = document.querySelector('[role=status]')
const form = document.querySelector('main form')
const params = new URLSearchParams(location.search)
const fail = () => {
  status.textContent = 'Could not continue. Restart the connection from your AI app.'
}

async function connect() {
  const {issuer,resource} = await (await fetch('/oauth/config')).json()
  if (!params.get('client_id') || params.get('resource') !== resource) return fail()
  const auth = createAuthClient(issuer)
  const {data:session,error} = await auth.getSession()
  if (error) return fail()
  if (form) {
    if (session?.user) {
      if ((await auth.oauth2.continue({selected:true})).error) fail()
      return
    }
    status.textContent = 'Use your Marketing Wiki account.'
    form.hidden = false
    form.onsubmit = async event=>{
      event.preventDefault()
      const button = form.querySelector('button')
      button.disabled = true
      try {
        const {data,error} = await auth.signIn.email(Object.fromEntries(new FormData(form)))
        if (error) status.textContent = 'Sign-in failed. Check your credentials and try again.'
        else if (!data?.redirect && (await auth.oauth2.continue({selected:true})).error) fail()
      } catch { fail() }
      finally { button.disabled = false }
    }
    return
  }
  const user = session?.user
  if (!user?.emailVerified || !/@watermission\.org$/i.test(user.email)) {
    status.textContent = 'A verified Water Mission account is required. Restart from your AI app.'
    return
  }
  const id = params.get('client_id')
  const {data:client} = await auth.oauth2.publicClient({query:{client_id:id}})
  if (!client) return fail()
  const hosts = (client.redirect_uris || [params.get('redirect_uri')]).map(uri=>new URL(uri).host)
  const scopes = params.get('scope') || ''
  status.textContent = user.email
  document.querySelector('#client').textContent = client.client_name || id
  const details = ['Client ID: '+id,'Redirect hosts: '+hosts.join(', '),'Resource: '+resource,'Permissions: '+scopes]
  if (hosts.every(host=>/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host))) {
    details.push('This app redirects to your computer. Only approve if you started it locally.')
  }
  if (scopes.split(' ').includes('offline_access')) details.push('This app may keep access when you are away.')
  for (const text of details) {
    const line = document.createElement('div')
    line.textContent = text
    document.querySelector('#details').append(line)
  }
  document.querySelector('main section').hidden = false
  for (const button of document.querySelectorAll('main button')) {
    button.onclick = async ()=>{
      document.querySelector('main section').hidden = true
      try {
        if ((await auth.oauth2.consent({accept:button.id==='allow'})).error) fail()
      } catch { fail() }
    }
  }
}
connect().catch(fail)
