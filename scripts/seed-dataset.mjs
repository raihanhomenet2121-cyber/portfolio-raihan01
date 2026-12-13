/**
 * Generic NDJSON dataset seeder.
 * Creates or replaces (upserts) every document found in the given .ndjson file.
 *
 * Usage: node scripts/seed-dataset.mjs docs/seeder-project-doa-anak.ndjson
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

const file = process.argv[2]
if (!file) {
  console.error('Usage: node scripts/seed-dataset.mjs <file.ndjson>')
  process.exit(1)
}

const filePath = path.resolve(file)
const docs = fs.readFileSync(filePath, 'utf8')
  .split(/\r?\n/)
  .filter(line => line.trim())
  .map((line, i) => {
    try {
      return JSON.parse(line)
    } catch (err) {
      console.error(`Invalid JSON on line ${i + 1}:`, err.message)
      process.exit(1)
    }
  })

console.log(`Seeding ${docs.length} document(s) from ${file}...`)

let tx = client.transaction()
for (const doc of docs) tx = tx.createOrReplace(doc)
const result = await tx.commit()

console.log('Seeded document IDs:', result.documentIds.join(', '))

const type = docs[0]._type
const verify = await client.fetch(`*[_type == $type] | order(order asc){_id, title, order}`, { type })
console.log(`Verify (${type}):`, JSON.stringify(verify, null, 2))
