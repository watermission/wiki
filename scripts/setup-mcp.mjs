import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

import { check, localSite, siteOrigin } from './check-mcp.mjs'

const link = JSON.parse(readFileSync('.neon','utf8'))
const env = parseEnv(readFileSync('.env.local','utf8'))
const project = 'quiet-snow-08289317'
const branch = 'mcp'
if (link.projectId !== project || link.branch !== branch || env.NEON_BRANCH !== branch ||
    !env.NEON_AUTH_BASE_URL || (process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_BASE_URL!==env.NEON_AUTH_BASE_URL)) {
  throw Error('Expected the wiki mcp branch and matching local Auth configuration. Run neon checkout mcp first.')
}
const origin = siteOrigin(process.argv[2])
if (process.env.SITE_URL && siteOrigin(process.env.SITE_URL)!==origin) throw Error('SITE_URL does not match the requested origin.')
const target = ['--project-id',project,'--branch',branch]
if (origin !== localSite) {
  await check(origin,{discovery:false})
  const domains = JSON.parse(execFileSync('neon',['neon-auth','domain','list',...target,'--output','json'],{encoding:'utf8'}))
  if (!domains.some(entry => (entry.domain ?? entry) === origin)) {
    execFileSync('neon',['neon-auth','domain','add',origin,...target],{stdio:'inherit'})
  }
}
execFileSync('neon',['neon-auth','config','oauth-server','update',...target,
  '--enabled','--login-page',origin+'/oauth/login/','--consent-page',origin+'/oauth/consent/',
  '--mcp-resource',origin+'/mcp','--mcp-client-id-metadata-documents'],{stdio:'inherit'})
console.log('OAuth configured for the wiki mcp branch at '+origin+'/mcp')
