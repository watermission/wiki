import { createAuthClient } from '@neon/auth'

const auth = createAuthClient(NEON_PUBLIC_URL)
const status = document.querySelector('[role=status]')
const login = document.querySelector('#login')
const logout = document.querySelector('#logout')

async function run(action) {
  login.disabled = logout.disabled = true
  try {
    const {error} = await action()
    if (error) throw error
  } catch {
    status.textContent = 'Request failed. Check the Microsoft provider, trusted origin and callback URI.'
  } finally {
    login.disabled = logout.disabled = false
  }
}

login.onclick = () => run(() => auth.signIn.social({
  provider: 'microsoft', callbackURL: location.origin + '/',
  errorCallbackURL: location.origin + '/?error=1'
}))
logout.onclick = () => run(async () => {
  const response = await auth.signOut()
  if (!response.error) location.replace('/')
  return response
})

run(async () => {
  const {data,error} = await auth.getSession()
  if (error) throw error
  const user = data?.user
  const failed = new URLSearchParams(location.search).has('error')
  history.replaceState(null,'','/')
  login.hidden = Boolean(user)
  logout.hidden = !user
  status.textContent = user
    ? 'Active Neon session. Email verified: ' + (user.emailVerified ? 'yes' : 'no') + '.'
    : failed ? 'Microsoft sign-in failed. Check provider settings.' : 'Signed out.'
  return {error}
})
