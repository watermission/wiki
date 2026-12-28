const params = new URLSearchParams(location.search)
const message = document.querySelector('.login__message')
if (params.has('denied') || params.has('error')) {
  message.textContent = params.has('denied')
    ? 'This account does not have wiki access. Check your email verification or contact your administrator.'
    : 'Sign-in failed. Check your email and password and try again.'
  message.hidden = false
}

const signin = document.querySelector('#signin')
const forgot = document.querySelector('#forgot')
const [requestCode, reset] = forgot.querySelectorAll('form')
const username = signin.querySelector('[name=email]')

function notify(text) {
  message.textContent = text
  message.hidden = !text
}

const toggles = document.querySelectorAll('.login__visibility')
function setVisibility(button, visible) {
  document.getElementById(button.getAttribute('aria-controls')).type = visible ? 'text' : 'password'
  button.setAttribute('aria-pressed', String(visible))
}
for (const button of toggles) {
  button.hidden = false
  button.onclick = () => setVisibility(button, button.getAttribute('aria-pressed') !== 'true')
}

function showForm() {
  toggles.forEach(button => setVisibility(button, false))
  const recovering = ['#forgot','#request'].includes(location.hash)
  signin.hidden = recovering
  forgot.hidden = !recovering
  reset.reset()
  reset.hidden = true
  requestCode.hidden = false
  notify('')
  if (recovering) {
    requestCode.elements.email.value = username.value
    requestCode.elements.email.focus()
  } else username.focus()
}
window.addEventListener('hashchange',showForm)
if (location.hash) showForm()

for (const form of [requestCode,reset]) {
  form.onsubmit = async event => {
    event.preventDefault()
    const fields = new FormData(form)
    if (form === reset && fields.get('password') !== fields.get('confirm')) {
      notify('The passwords don’t match.')
      return
    }
    const submit = form.querySelector('button[type=submit]')
    submit.disabled = true
    notify('')
    try {
      const response = await fetch(form.action,{
        method:'POST', body:new URLSearchParams(fields), redirect:'error'
      })
      if (forgot.hidden || form.hidden) return
      if (response.status === 400) {
        notify(form === requestCode ? 'Use your @watermission.org email address.' : 'Check the code and new password, or request a new code.')
      } else if (response.status !== 204) {
        notify('Unable to reset your password right now. Please try again later.')
      } else if (form === requestCode) {
        history.replaceState(null,'',location.pathname+location.search+'#forgot')
        username.value = reset.elements.email.value = fields.get('email')
        requestCode.hidden = true
        reset.hidden = false
        reset.elements.otp.focus()
      } else {
        history.replaceState(null,'',location.pathname+location.search)
        showForm()
        signin.querySelector('[name=password]').value = ''
        notify('Password updated. Sign in with your new password.')
      }
    } catch {
      notify('Unable to connect. Please try again.')
    } finally {
      submit.disabled = false
    }
  }
}
