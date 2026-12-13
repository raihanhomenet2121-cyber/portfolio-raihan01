/**
 * Add cloud/database skills to "The Arsenal" and extend "Technical Proficiency".
 * Applies to Sanity (createOrReplace), writes a focused seeder, and syncs the master seed.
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

// ---- Documents to create / update -------------------------------------------
const docs = [
  // The Arsenal: new cloud category + repositioning of the others
  {
    _id: 'skillcat-cloud',
    _type: 'skillCategory',
    name: 'Cloud, Database & Storage',
    icon: '☁️',
    skills: ['Supabase', 'Firebase', 'PostgreSQL', 'Backblaze', 'Cloudinary'],
    order: 2,
  },
  { _id: 'skillcat-mobile', _type: 'skillCategory', name: 'Mobile & Desktop Development', icon: '🛡️', skills: ['Flutter', 'Dart', 'Kotlin', 'Java', 'C#', '.NET', 'WPF', 'Windows Forms'], order: 3 },
  { _id: 'skillcat-iot', _type: 'skillCategory', name: 'IoT & Hardware', icon: '🔧', skills: ['Arduino UNO', 'C++', 'IoT Development'], order: 4 },
  { _id: 'skillcat-design', _type: 'skillCategory', name: 'Design & Productivity', icon: '📜', skills: ['Figma', 'Git', 'GitHub', 'Visual Studio Code', 'Android Studio', 'Microsoft Office'], order: 5 },

  // Technical Proficiency: new entries + UI/UX moved down
  { _id: 'prof-flutter-dart', _type: 'proficiency', name: 'Flutter & Dart', level: 78, order: 6 },
  { _id: 'prof-node-express', _type: 'proficiency', name: 'Node.js & Express', level: 75, order: 7 },
  { _id: 'prof-csharp', _type: 'proficiency', name: 'C# / .NET', level: 75, order: 8 },
  { _id: 'prof-uiux', _type: 'proficiency', name: 'UI/UX Design', level: 75, order: 9 },
  { _id: 'prof-postgresql', _type: 'proficiency', name: 'PostgreSQL', level: 70, order: 10 },
  { _id: 'prof-cpp', _type: 'proficiency', name: 'C++', level: 68, order: 11 },
  { _id: 'prof-python', _type: 'proficiency', name: 'Python', level: 65, order: 12 },
]

let tx = client.transaction()
for (const doc of docs) tx = tx.createOrReplace(doc)
const result = await tx.commit()
console.log('Upserted:', result.documentIds.join(', '))

// ---- Focused seeder file -----------------------------------------------------
const seederPath = path.resolve('docs/seeder-arsenal-proficiency.ndjson')
fs.writeFileSync(seederPath, docs.map(d => JSON.stringify(d)).join('\n') + '\n')
console.log('Wrote seeder:', path.basename(seederPath))

// ---- Sync master seed (replace matching _id lines, append the rest) ----------
const seedPath = path.resolve('docs/sanity-seed.ndjson')
const lines = fs.readFileSync(seedPath, 'utf8').split(/\r?\n/).filter(Boolean)
for (const doc of docs) {
  const idx = lines.findIndex(l => JSON.parse(l)._id === doc._id)
  if (idx >= 0) lines[idx] = JSON.stringify(doc)
  else lines.push(JSON.stringify(doc))
}
fs.writeFileSync(seedPath, lines.join('\n') + '\n')
console.log('Master seed documents total:', lines.length)

// ---- Verify -----------------------------------------------------------------
const cats = await client.fetch('*[_type=="skillCategory"] | order(order asc){name, skills, order}')
const profs = await client.fetch('*[_type=="proficiency"] | order(order asc){name, level, order}')
console.log('CATEGORIES:', JSON.stringify(cats, null, 2))
console.log('PROFICIENCY:', JSON.stringify(profs, null, 2))
