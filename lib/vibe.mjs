// The vibecoding composer: modules → files for a target repo.
// Node ≥ 18, no dependencies. bin/vibe.mjs is the CLI on top of it; the
// website's picker mirrors composeAgents() so its preview matches apply.

import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fs.realpathSync(fileURLToPath(import.meta.url))), '..')
const MODULES = path.join(ROOT, 'modules')
const PROFILES = path.join(ROOT, 'profiles', 'profiles.json')
const PLUGINS = path.join(ROOT, 'plugins')

export const KIND_ORDER = ['core', 'layout', 'practice', 'stack', 'design', 'ci']
export const NESTED_BUDGET = 150

const read = f => fs.readFileSync(f, 'utf8')
const kindRank = m => KIND_ORDER.indexOf(m.kind ?? 'practice')

export class VibeError extends Error {}

// ------------------------------------------------------------ loading

export function loadModules () {
  const mods = {}
  for (const d of fs.readdirSync(MODULES).sort()) {
    const f = path.join(MODULES, d, 'module.json')
    if (!fs.existsSync(f)) continue
    const m = JSON.parse(read(f))
    m._dir = path.join(MODULES, d)
    mods[m.id] = m
  }
  return mods
}

export function loadProfiles () {
  return fs.existsSync(PROFILES) ? JSON.parse(read(PROFILES)).profiles : []
}

/** Expand requires; order by kind, then selection order. */
export function resolve (selected, mods) {
  const seen = new Set()
  const out = []
  const visit = (id, stack = []) => {
    if (seen.has(id)) return
    if (!mods[id]) throw new VibeError(`unknown module '${id}'. Run \`vibe list\`.`)
    if (stack.includes(id)) throw new VibeError(`require cycle: ${[...stack, id].join(' -> ')}`)
    for (const r of mods[id].requires ?? []) visit(r, [...stack, id])
    seen.add(id)
    out.push(id)
  }
  selected.forEach(id => visit(id))
  return out.map((id, i) => [id, i]).sort((a, b) => kindRank(mods[a[0]]) - kindRank(mods[b[0]]) || a[1] - b[1]).map(x => x[0])
}

export function selection ({ profile, modules }, mods) {
  const chosen = []
  if (profile) {
    const p = loadProfiles().find(x => x.id === profile)
    if (!p) throw new VibeError(`unknown profile '${profile}'.`)
    chosen.push(...p.modules)
  }
  if (modules) chosen.push(...modules.split(',').map(s => s.trim()).filter(Boolean))
  return resolve(chosen.length ? chosen : ['core'], mods)
}

// ------------------------------------------------------------ params

export function render (text, params) {
  return String(text)
    // a path param of "." (an org repo keeps docs at its root) renders `{{docs_root}}/rfcs/` as `rfcs/`
    .replace(/\{\{\s*([a-z_]+)\s*\}\}\//g, (m, k) => (k in params ? (['.', ''].includes(String(params[k])) ? '' : `${params[k]}/`) : m))
    .replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (m, k) => (k in params ? String(params[k]) : m))
}

export function paramsFor (ids, mods, sets, target) {
  const p = { today: new Date().toISOString().slice(0, 10), dir_name: path.basename(path.resolve(target)) }
  for (const id of ids) {
    for (const spec of mods[id].params ?? []) if (!(spec.id in p)) p[spec.id] = spec.default ?? ''
  }
  Object.assign(p, sets)
  for (const k of Object.keys(p)) p[k] = render(p[k], p)
  return p
}

// ------------------------------------------------------------ AGENTS.md composition

/** Split an agents.md fragment into [section, body] blocks. */
export function fragments (text) {
  const out = []
  let cur = null
  let buf = []
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*<!--\s*into:\s*(.+?)\s*-->\s*$/)
    if (m) {
      if (cur !== null) out.push([cur, buf.join('\n')])
      cur = m[1]
      buf = []
    } else if (cur !== null) buf.push(line)
  }
  if (cur !== null) out.push([cur, buf.join('\n')])
  return out
}

export function insertInto (doc, section, body) {
  const lines = doc.split('\n')
  const bodyLines = body.replace(/^\n+|\n+$/g, '').split('\n')
  const head = lines.findIndex(l => l.trim().toLowerCase() === `## ${section}`.toLowerCase())
  if (head < 0) {
    let anchor = lines.findIndex(l => l.trim().toLowerCase() === '## open decisions')
    if (anchor < 0) anchor = lines.length
    return [...lines.slice(0, anchor), `## ${section}`, '', ...bodyLines, '', ...lines.slice(anchor)].join('\n')
  }
  let end = lines.findIndex((l, i) => i > head && l.startsWith('## '))
  if (end < 0) end = lines.length
  let last = end - 1
  while (last > head && !lines[last].trim()) last--
  const a = lines[last].trimStart()[0] ?? ''
  const b = bodyLines[0].trimStart()[0] ?? ''
  const joins = a !== '' && '|-'.includes(a) && a === b
  return [...lines.slice(0, last + 1), ...(joins ? [] : ['']), ...bodyLines, ...lines.slice(last + 1)].join('\n')
}

export function composeAgents (ids, mods, params) {
  let doc = render(read(path.join(MODULES, 'core/files/AGENTS.md')), params)
  for (const id of ids) {
    const frag = mods[id].agents
    if (!frag) continue
    for (const [section, body] of fragments(render(read(path.join(mods[id]._dir, frag)), params))) {
      doc = insertInto(doc, section, body)
    }
  }
  return doc.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n'
}

export function pluginsFor (ids, mods) {
  const set = new Set()
  for (const id of ids) {
    if (mods[id].plugin) set.add(mods[id].plugin)
    for (const s of mods[id].skills ?? []) set.add(s.split(':')[0])
  }
  return [...set].sort()
}

/** Skills from other publishers that the selected modules recommend, deduplicated by install command. */
export function recommendsFor (ids, mods) {
  const seen = new Map()
  for (const id of ids) for (const r of mods[id].recommends ?? []) if (!seen.has(r.install)) seen.set(r.install, { ...r, module: id })
  return [...seen.values()]
}

export function composeSettings (ids, mods) {
  return JSON.stringify({
    extraKnownMarketplaces: { vibecoding: { source: { source: 'github', repo: 'slntopp/vibecoding' } } },
    enabledPlugins: Object.fromEntries(pluginsFor(ids, mods).map(p => [`${p}@vibecoding`, true]))
  }, null, 2) + '\n'
}

// ------------------------------------------------------------ planning

/**
 * Every file the selection writes: [{ dest, content, module, user, importInto }].
 * Entries for the same destination are merged: an `append` entry goes after
 * the base content, whichever module comes first. User-scope files (~/…) have
 * content null unless `user` is true.
 */
export function plannedFiles (ids, mods, params, { user = false } = {}) {
  const order = []
  const base = new Map()
  const extra = new Map()
  let agentsDone = false
  const note = (dest, entry) => { if (!base.has(dest) && !extra.has(dest)) order.push(dest); return entry }

  for (const id of ids) {
    const m = mods[id]
    for (const f of m.files ?? []) {
      const items = f.each
        ? String(params[f.each] ?? '').split(',').map(s => s.trim()).filter(Boolean)
        : [null]
      for (const item of items) {
        const p = item ? { ...params, area: item } : params
        let dest = render(f.to, p)
        if (dest.startsWith('~')) {
          const content = user ? render(read(path.join(m._dir, f.from)), p) : null
          note(dest, null)
          base.set(dest, { dest, content, module: id, user: true, importInto: f.import_into })
          continue
        }
        dest = path.normalize(dest)
        let content
        if (f.compose === 'settings') content = composeSettings(ids, mods)
        else if (f.compose) {
          if (agentsDone) continue
          agentsDone = true
          content = composeAgents(ids, mods, p)
        } else content = render(read(path.join(m._dir, f.from)), p)
        note(dest, null)
        if (f.append) extra.set(dest, [...(extra.get(dest) ?? []), { content, module: id }])
        else base.set(dest, { dest, content, module: id, user: false })
      }
    }
  }

  return order.map(dest => {
    const b = base.get(dest)
    const adds = extra.get(dest) ?? []
    if (b?.user) return b
    const parts = [...(b ? [b.content] : []), ...adds.map(a => a.content)]
    return {
      dest,
      content: parts.map(x => x.replace(/\n+$/, '') + '\n').join('\n'),
      module: b?.module ?? adds[0].module,
      user: false
    }
  })
}

export function gitRev () {
  try {
    return execFileSync('git', ['-C', ROOT, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch { return 'unknown' }
}

// ------------------------------------------------------------ catalog

export function skillIndex () {
  const out = []
  for (const p of fs.readdirSync(PLUGINS).sort()) {
    const pj = path.join(PLUGINS, p, '.claude-plugin', 'plugin.json')
    if (!fs.existsSync(pj)) continue
    const meta = JSON.parse(read(pj))
    const skillsDir = path.join(PLUGINS, p, 'skills')
    const skills = []
    for (const s of fs.existsSync(skillsDir) ? fs.readdirSync(skillsDir).sort() : []) {
      const f = path.join(skillsDir, s, 'SKILL.md')
      if (!fs.existsSync(f)) continue
      const text = read(f)
      const fm = text.match(/^---\n([\s\S]*?)\n---\n/)
      const desc = fm?.[1].match(/^description:\s*(.+)$/m)?.[1].trim() ?? ''
      skills.push({
        name: s, id: `${meta.name}:${s}`, description: desc,
        path: path.relative(ROOT, f), body: fm ? text.slice(fm[0].length) : text
      })
    }
    out.push({ name: meta.name, description: meta.description ?? '', version: meta.version ?? '', skills })
  }
  return out
}

export function catalog () {
  const mods = loadModules()
  const modules = Object.values(mods).map(m => {
    const files = (m.files ?? []).map(f => ({
      to: f.to,
      from: f.from,
      content: f.compose === 'settings' ? composeSettings(['core'], mods) : read(path.join(m._dir, f.from)),
      ...(f.each ? { each: f.each } : {}),
      ...(f.compose ? { compose: f.compose } : {}),
      ...(f.append ? { append: true } : {})
    }))
    const frag = m.agents ? read(path.join(m._dir, m.agents)) : ''
    const { _dir, ...rest } = m
    return { ...rest, files, agents_fragment: frag, agents_sections: fragments(frag).map(x => x[0]) }
  }).sort((a, b) => kindRank(a) - kindRank(b) || a.id.localeCompare(b.id))
  return {
    name: 'vibecoding',
    repo: 'slntopp/vibecoding',
    version: gitRev(),
    generated: new Date().toISOString().slice(0, 10),
    profiles: loadProfiles(),
    modules,
    plugins: skillIndex()
  }
}

// ------------------------------------------------------------ lint

const STATUS_RE = /(\*\*)?(Status|As of)(\*\*)?[:\s]/i
const DATE_RE = /\b20\d\d-\d\d-\d\d\b|\{\{today\}\}/
const SKIP_DIRS = new Set(['.git', 'node_modules', '.build', '.vibecoding', 'vendor', 'dist', 'build'])

function * walk (dir, name) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.')) yield * walk(path.join(dir, e.name), name) } else if (e.name === name) yield path.join(dir, e.name)
  }
}

export function lint (dir) {
  const target = path.resolve(dir)
  const problems = []
  const notes = []
  let budget = 250
  const man = path.join(target, '.vibecoding', 'manifest.json')
  if (fs.existsSync(man)) budget = Number(JSON.parse(read(man)).params?.agents_budget ?? budget)

  const lines = f => read(f).split('\n').length - (read(f).endsWith('\n') ? 1 : 0)
  const agents = path.join(target, 'AGENTS.md')
  const claude = path.join(target, 'CLAUDE.md')
  if (fs.existsSync(agents)) {
    const n = lines(agents);
    (n > budget ? problems : notes).push(`AGENTS.md: ${n} lines (budget ${budget})`)
    if (fs.existsSync(claude) && !read(claude).includes('@AGENTS.md')) {
      problems.push('CLAUDE.md exists but does not import @AGENTS.md: Claude Code will not read the shared rules')
    }
  } else if (fs.existsSync(claude)) {
    const n = lines(claude);
    (n > budget ? problems : notes).push(`CLAUDE.md: ${n} lines (budget ${budget}); no AGENTS.md, so Codex and Cursor see nothing`)
  } else problems.push('no AGENTS.md or CLAUDE.md')

  for (const f of walk(target, 'AGENTS.md')) {
    if (f === agents) continue
    const n = lines(f)
    if (n > NESTED_BUDGET) problems.push(`${path.relative(target, f)}: ${n} lines (area budget ${NESTED_BUDGET})`)
  }

  for (const folder of ['rfcs', 'runbooks', 'incidents', 'handovers']) {
    for (const root of [path.join(target, 'docs', folder), path.join(target, folder)]) {
      if (!fs.existsSync(root)) continue
      for (const doc of fs.readdirSync(root).filter(x => x.endsWith('.md')).sort()) {
        if (doc.includes('template') || doc.toLowerCase() === 'readme.md') continue
        const head = read(path.join(root, doc)).split('\n').slice(0, 6).join('\n')
        if (!STATUS_RE.test(head) || !DATE_RE.test(head)) {
          problems.push(`${path.relative(target, path.join(root, doc))}: no status line with a date in the first lines`)
        }
      }
    }
  }
  return { notes, problems }
}
