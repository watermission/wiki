import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { createAuthClient } from '@neon/auth'

const base = new URL(process.env.NEON_AUTH_BASE_URL)
if (base.protocol !== 'https:' || !base.hostname.endsWith('.neon.tech')) throw Error('Check the Neon Auth URL.')
const auth = createAuthClient(base.href)
const options = { headers: { Origin: 'http://localhost:8080' }, redirect: 'error' }

async function setup() {
  if (!process.stdin.isTTY) throw Error('Interactive terminal required.')
  let hidden = false
  const output = new Writable({write(chunk,encoding,done) {
    if (!hidden) process.stdout.write(chunk)
    done()
  }})
  const rl = createInterface({input:process.stdin,output,terminal:true,historySize:0})
  async function secret(label) {
    process.stdout.write(label)
    hidden = true
    try { return await rl.question('') }
    finally { hidden = false; console.log() }
  }
  try {
    const email = (await rl.question('Water Mission email: ')).trim().toLowerCase()
    if (!/^[^@\s]+@watermission\.org$/.test(email)) return console.error('Use your @watermission.org address.')
    const verify = process.argv.includes('--verify')
    const result = verify
      ? await auth.emailOtp.sendVerificationOtp({email,type:'email-verification'},options)
      : await auth.forgetPassword.emailOtp({email},options)
    if (result.error) return console.error('Code request failed. Check Neon email settings and localhost access.')
    const otp = (await secret('Enter the code from your email (hidden): ')).trim()
    if (!otp) return
    let response
    if (verify) {
      response = await auth.emailOtp.verifyEmail({email,otp},options)
    } else {
      const password = await secret('New wiki password (hidden): ')
      if (!password || password !== await secret('Confirm password (hidden): ')) return console.error('Passwords must match.')
      response = await auth.emailOtp.resetPassword({email,otp,password},options)
    }
    if (response.error || !response.data?.success && !response.data?.status) {
      return console.error('Request failed. Check the code, password policy and account settings.')
    }
    console.log(verify ? 'Email verified.' : 'Password set. Sign in to the wiki.')
  } finally { rl.close() }
}
setup().catch(()=>{console.error('Account setup failed. Check Neon connectivity and settings.');process.exitCode=1})
