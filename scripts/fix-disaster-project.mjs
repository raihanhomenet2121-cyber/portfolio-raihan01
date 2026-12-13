/**
 * One-off: fix the Disaster Management project description (remove Laravel,
 * state the real stack: Express.js, React, Supabase, Backblaze, Flutter).
 * Also writes a focused seeder and syncs the master seed line.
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

const ID = 'project-disaster-mgmt'
const NEW_PROCESS =
  'Requirements gathered with the Social Affairs Office, followed by iterative development: ' +
  'database layer on Supabase, REST API built with Express.js, a responsive web dashboard with React, ' +
  'file storage on Backblaze, and a companion mobile app with Flutter.'

// 1) Patch the live document
await client.patch(ID).set({ process: NEW_PROCESS }).commit()
console.log('Patched live:', ID)

// 2) Regenerate a focused seeder from the current live doc
const doc = await client.fetch('*[_id == $id][0]', { id: ID })
for (const k of ['_createdAt', '_updatedAt', '_rev', '_system']) delete doc[k]

const seederPath = path.resolve('docs/seeder-project-disaster-mgmt.ndjson')
fs.writeFileSync(seederPath, JSON.stringify(doc) + '\n')
console.log('Wrote seeder:', path.basename(seederPath))

// 3) Upsert the line in the master seed
const seedPath = path.resolve('docs/sanity-seed.ndjson')
const lines = fs.readFileSync(seedPath, 'utf8').split(/\r?\n/).filter(Boolean)
const idx = lines.findIndex(l => JSON.parse(l)._id === ID)
if (idx >= 0) {
  lines[idx] = JSON.stringify(doc)
  console.log('Updated master seed line', idx)
} else {
  lines.push(JSON.stringify(doc))
  console.log('Appended to master seed')
}
fs.writeFileSync(seedPath, lines.join('\n') + '\n')

console.log('Verify process:', (await client.fetch('*[_id == $id][0]{process, tech}', { id: ID })).process)
