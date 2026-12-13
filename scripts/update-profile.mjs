/**
 * Update the profile document in Sanity:
 *   - upload a new profile photo and patch profile-main.photo
 *   - update profile-main.title and profile-main.summary
 *
 * Usage: node scripts/update-profile.mjs [path-to-photo]
 * Default photo: docs/new_profil_portfolio.webp
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createClient } from '@sanity/client'

// ---- minimal .env reader ----
const env = Object.fromEntries(
  fs.readFileSync(path.resolve('.env'), 'utf8')
    .split(/\r?\n/)
    .filter(line => line.trim() && !line.startsWith('#'))
    .map(line => {
      const idx = line.indexOf('=')
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()]
    })
)

// Prefer the Sanity CLI auth token (project owner) over the Viewer token in .env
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

const TITLE = 'Software Engineering Student'
const SUMMARY = [
  'Final-year (Grade 12 / 3rd-year) Software Engineering student at SMK Negeri 1 Cimahi,',
  'holding a solid academic record as a top student and overall academic champion,',
  'combined with organizational leadership experience as a former student council president (OSIS).',
  'Skilled in software development, data analysis, and graphic design, with strong communication',
  'and teamwork abilities.',
].join(' ')

const photoPath = path.resolve(process.argv[2] || 'docs/new_profil_portfolio.webp')
if (!fs.existsSync(photoPath)) {
  console.error('Photo not found:', photoPath)
  process.exit(1)
}

console.log('Uploading photo:', photoPath, `(${(fs.statSync(photoPath).size / 1024).toFixed(0)} KB)`)

const asset = await client.assets.upload('image', fs.createReadStream(photoPath), {
  filename: path.basename(photoPath),
})
console.log('Asset uploaded:', asset._id)

await client
  .patch('profile-main')
  .set({
    photo: { _type: 'image', asset: { _ref: asset._id } },
    title: TITLE,
    summary: SUMMARY,
  })
  .commit()

console.log('profile-main updated (photo, title, summary).')

const check = await client.fetch(
  '*[_type == "profile"][0]{name, title, summary, photo{asset->{url}}}'
)
console.log('Verify:', JSON.stringify(check, null, 2))
