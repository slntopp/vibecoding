// CI for this repo: JSON parses, every profile applies twice (the second run
// writes nothing) and lints, catalog.json is current, templates carry no
// private paths or long hex ids. Node ≥ 18, no dependencies.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { catalog, loadProfiles, lint } from '../lib/vibe.mjs'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const fail = []
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' })

for (const f of git('ls-files', '*.json').split('\n').filter(Boolean)) {
  try { JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')) } catch (e) { fail.push(`bad JSON: ${f}: ${e.message}`) }
}

const vibe = path.join(root, 'bin', 'vibe.mjs')
for (const p of loadProfiles()) {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), `vibe-${p.id}-`))
  execFileSync(process.execPath, [vibe, 'apply', '--profile', p.id, '--target', t], { encoding: 'utf8' })
  const again = execFileSync(process.execPath, [vibe, 'apply', '--profile', p.id, '--target', t], { encoding: 'utf8' })
  if (/^ {2}[+~] /m.test(again)) fail.push(`${p.id}: second apply wrote files\n${again}`)
  const { problems } = lint(t)
  problems.forEach(x => fail.push(`${p.id}: ${x}`))
}

const strip = c => { const { version, generated, ...rest } = c; return JSON.stringify(rest) }
const committed = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'))
if (strip(committed) !== strip(catalog())) fail.push('catalog.json is stale: run `node bin/vibe.mjs catalog`')

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name)
  if (e.isSymbolicLink()) return []
  return e.isDirectory() ? walk(p) : /\.(md|json)$/.test(e.name) ? [p] : []
})
for (const f of [...walk(path.join(root, 'modules')), ...walk(path.join(root, 'plugins'))]) {
  const t = fs.readFileSync(f, 'utf8')
  if (/\/Users\/|\/home\/[a-z]|\b[0-9a-f]{32}\b/.test(t)) fail.push(`private-looking path or id in ${path.relative(root, f)}`)
}

if (fail.length) {
  console.error(fail.join('\n'))
  process.exit(1)
}
console.log(`ok: ${loadProfiles().length} profiles, catalog current, templates clean`)
