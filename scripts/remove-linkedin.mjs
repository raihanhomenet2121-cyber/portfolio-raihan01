/**
 * Remove the LinkedIn URL from the profile (unset field) and sync the master seed.
 * Usage: node scripts/remove-linkedin.mjs
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createClient } from '@sanity/client'

const env = Object.fromEntries(
  fs.readFileSync(path.resolve('.env'), 'utf8')
    .split(/\r?\n/)
    .filter(line => line.trim() && !line.startsWith('#'))
    .map(line => {
      const idx = line.indexOf('=')
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()]
    })
)

let token = env.VITE_SANITY_TOKEN
try {
  const cliConfig = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config', 'sanity', 'config.json'), 'utf8'))
  if (cliConfig.authToken) token = cliConfig.authToken
} catch { /* fall back to .env token */ }

const client = createClient({
  projectId: env.VITE_SANITY_PROJECT_ID,
  dataset: env.VITE_SANITY_DATASET || 'production',
  apiVersion: env.VITE_SANITY_API_VERSION || '2024-01-01',
  token,
  useCdn: false,
})

await client.patch('profile-main').unset(['linkedin']).commit()
console.log('Unset linkedin on profile-main')

const doc = await client.fetch('*[_id == "profile-main"][0]')
console.log('linkedin now:', doc.linkedin ?? '(none)')

// Sync master seed line
const seedPath = path.resolve('docs/sanity-seed.ndjson')
const lines = fs.readFileSync(seedPath, 'utf8').split(/\r?\n/).filter(Boolean)
const clean = { ...doc }
for (const k of ['_createdAt', '_updatedAt', '_rev', '_system']) delete clean[k]
const idx = lines.findIndex(l => JSON.parse(l)._id === 'profile-main')
if (idx >= 0) lines[idx] = JSON.stringify(clean)
else lines.unshift(JSON.stringify(clean))
fs.writeFileSync(seedPath, lines.join('\n') + '\n')
console.log('Master seed updated (profile-main)')
