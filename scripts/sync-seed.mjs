/**
 * Sync docs/sanity-seed.ndjson (targeted, non-destructive):
 *   - replace the profile line with the current live profile doc
 *   - ensure the new "Kumpulan Doa Anak" project line is present
 *
 * Usage: node scripts/sync-seed.mjs [extra-seeder.ndjson ...]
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

const seedPath = path.resolve('docs/sanity-seed.ndjson')
const lines = fs.readFileSync(seedPath, 'utf8').split(/\r?\n/).filter(Boolean)
const ids = () => lines.map(l => JSON.parse(l)._id)

// 1) refresh the profile line from live
const profile = await client.fetch('*[_type == "profile"][0]')
const pIdx = ids().indexOf(profile._id)
if (pIdx >= 0) {
  lines[pIdx] = JSON.stringify(profile)
  console.log('Updated seed line for', profile._id)
} else {
  lines.unshift(JSON.stringify(profile))
  console.log('Inserted seed line for', profile._id)
}

// 2) append any extra seeder docs that are not yet in the seed
for (const extra of process.argv.slice(2)) {
  const extraDocs = fs.readFileSync(path.resolve(extra), 'utf8').split(/\r?\n/).filter(Boolean)
  for (const line of extraDocs) {
    const { _id } = JSON.parse(line)
    if (ids().includes(_id)) {
      console.log('Already in seed:', _id)
    } else {
      lines.push(line)
      console.log('Appended to seed:', _id)
    }
  }
}

fs.writeFileSync(seedPath, lines.join('\n') + '\n')
console.log('Seed documents total:', lines.length)
