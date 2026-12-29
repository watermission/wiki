import { pathToFileURL } from 'node:url'
import { parseEnv } from 'node:util'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

export const localSite = 'http://localhost:8080'
export function siteOrigin(value = localSite) {
  const url = new URL(value)
  if ((url.protocol !== 'https:' && url.origin !== localSite) ||
      url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw Error('Provide an HTTPS origin without /mcp, a path, credentials or query parameters.')
  }
  return url.origin
}

export async function check(site = localSite, {discovery=true,signal=AbortSignal.timeout(20000)}={}) {
  site = siteOrigin(site)
  const local = parseEnv(readFileSync('.env.local','utf8'))
  assert.equal(local.NEON_BRANCH,'mcp','Check out the mcp Neon branch first.')
  const issuer = local.NEON_AUTH_BASE_URL.replace(/\/$/,'')
  const challenge = await fetch(site+'/mcp',{redirect:'manual',signal})
  await challenge.body?.cancel()
  assert.ok(challenge.status===401 && challenge.headers.get('www-authenticate')?.includes(site+'/.well-known/oauth-protected-resource/mcp'),'Expected OAuth challenge on /mcp, received HTTP '+challenge.status)
  console.log('PASS  Anonymous access blocked')
  const metadata = await (await fetch(site+'/.well-known/oauth-protected-resource/mcp',{signal,redirect:'error'})).json()
  assert.ok(metadata.resource===site+'/mcp' && metadata.authorization_servers?.[0]===issuer,'Wrong resource or branch. Restart npm start.')
  console.log('PASS  Wiki points to the mcp issuer')
  if (site !== localSite) {
    for (const path of ['/wiki.json','/llms-full.txt']) {
      const response = await fetch(site+path,{redirect:'manual',signal})
      await response.body?.cancel()
      assert.ok(response.status===401 || (response.status===303 && response.headers.get('location')?.startsWith('/login/')), 'Expected authentication on '+path)
    }
    console.log('PASS  Wiki exports require sign-in')
  }
  if (!discovery) return
  const remote = await fetch(issuer+'/.well-known/oauth-authorization-server',{signal})
  assert.ok(remote.ok,'Neon OAuth discovery failed. Check npm run mcp:setup.')
  const provider = await remote.json()
  assert.ok(provider.issuer===issuer && provider.authorization_endpoint && provider.token_endpoint,'Missing OAuth endpoints or issuer mismatch')
  console.log('PASS  Neon OAuth discovery')
  return provider
}
export function isMcpCommand(meta) {
  if (meta.main !== undefined) return meta.main
  if (process.argv[1] && meta.url===pathToFileURL(process.argv[1]).href) {
    console.error('Node '+process.version+' cannot run this MCP command. Run "nvm use" in the wiki directory to switch to Node 26, then retry.')
    process.exitCode = 1
  }
  return false
}

if (isMcpCommand(import.meta)) check(process.argv[2]).catch(error=>{
  console.error(error.cause?.code || error.message)
  process.exitCode = 1
})
