#!/usr/bin/env node
// vibe: compose vibecoding modules into a repository. Node ≥ 18, no dependencies.
//
//   vibe list                               modules and profiles
//   vibe show <module>                      one module: params, files, skills
//   vibe plan  [selection] [--target DIR]   what apply would write
//   vibe apply [selection] [--target DIR] [--user] [--dry-run]
//   vibe lint  [DIR]                        AGENTS.md budget, CLAUDE.md import, dated docs
//   vibe catalog [--out FILE]               catalog.json for the website
//
// selection: --profile ID and/or --modules a,b,c, plus --set key=value (repeatable).
//
// Run it from a clone (bin/vibe), or without one:
//   npx -y github:slntopp/vibecoding plan --profile worker-service
//
// apply never overwrites. A file that already exists gets a proposal at
// .vibecoding/proposed/<path> instead, for a person or an agent
// (vibecoding:adopt) to merge with judgment.

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  ROOT, KIND_ORDER, VibeError, loadModules, loadProfiles, selection, paramsFor,
  plannedFiles, pluginsFor, recommendsFor, fragments, gitRev, catalog, lint
} from '../lib/vibe.mjs'

const USAGE = fs.readFileSync(new URL(import.meta.url), 'utf8')
  .split('\n').filter(l => l.startsWith('//')).map(l => l.replace(/^\/\/ ?/, '')).join('\n')

function parse (argv) {
  const args = { _: [], set: {} }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const take = () => {
      const v = argv[++i]
      if (v === undefined) throw new VibeError(`${a} needs a value`)
      return v
    }
    if (a === '--set') {
      const v = take()
      const eq = v.indexOf('=')
      if (eq < 1) throw new VibeError(`--set wants key=value, got '${v}'`)
      args.set[v.slice(0, eq)] = v.slice(eq + 1)
    } else if (['--profile', '--modules', '--target', '--out'].includes(a)) args[a.slice(2)] = take()
    else if (a === '--user') args.user = true
    else if (a === '--dry-run') args.dryRun = true
    else if (a === '-h' || a === '--help') args.help = true
    else if (a.startsWith('--')) throw new VibeError(`unknown option ${a}`)
    else args._.push(a)
  }
  return args
}

const pad = (s, n) => String(s).padEnd(n)
const expand = p => p.startsWith('~') ? path.join(os.homedir(), p.slice(1)) : p

function cmdList () {
  const mods = loadModules()
  console.log('modules:')
  for (const m of Object.values(mods).sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.id.localeCompare(b.id))) {
    console.log(`  ${pad(m.id, 18)} ${pad(m.kind, 9)} ${m.title}`)
  }
  console.log('\nprofiles:')
  for (const p of loadProfiles()) console.log(`  ${pad(p.id, 18)} ${p.modules.join(', ')}`)
}

function cmdShow (args) {
  const m = loadModules()[args._[1]]
  if (!m) throw new VibeError(`unknown module '${args._[1] ?? ''}'`)
  console.log(`${m.id}: ${m.title}\n\n${m.summary}\n`)
  console.log(`kind ${m.kind} · fits ${(m.fits ?? []).join(', ')} · layouts ${(m.layouts ?? []).join(', ')}`)
  console.log(`requires: ${(m.requires ?? []).join(', ') || 'nothing'}`)
  if (m.params?.length) {
    console.log('params:')
    for (const p of m.params) console.log(`  --set ${p.id}=…   ${p.ask} (default: ${p.default ?? ''})`)
  }
  if (m.files?.length) {
    console.log('files:')
    for (const f of m.files) console.log(`  ${f.to}`)
  }
  if (m.agents) console.log('adds to AGENTS.md: ' + fragments(fs.readFileSync(path.join(m._dir, m.agents), 'utf8')).map(x => x[0]).join(', '))
  console.log('skills: ' + ((m.skills ?? []).join(', ') || 'none'))
}

function addImport (claudeMd, imported) {
  const line = `@${path.basename(imported)}`
  const text = fs.existsSync(claudeMd) ? fs.readFileSync(claudeMd, 'utf8') : ''
  if (text.split('\n').includes(line)) return
  fs.mkdirSync(path.dirname(claudeMd), { recursive: true })
  fs.writeFileSync(claudeMd, text.trimEnd() + (text.trim() ? '\n\n' : '') + line + '\n')
}

function cmdPlan (args, apply) {
  const mods = loadModules()
  const ids = selection(args, mods)
  const target = path.resolve(args.target ?? '.')
  const params = paramsFor(ids, mods, args.set, target)
  const write = apply && !args.dryRun

  console.log(`modules: ${ids.join(', ')}`)
  console.log(`target:  ${target}\n`)
  const written = []
  const proposed = []
  const skipped = []

  for (const f of plannedFiles(ids, mods, params, { user: !!args.user })) {
    if (f.content === null) {
      skipped.push([f.dest, f.module, 'user scope: pass --user to write it'])
      continue
    }
    const file = f.user ? expand(f.dest) : path.join(target, f.dest)
    if (fs.existsSync(file)) {
      if (fs.readFileSync(file, 'utf8') === f.content) continue
      const prop = path.join(target, '.vibecoding', 'proposed', f.dest.replace(/^~\/?/, ''))
      proposed.push([f.dest, f.module, path.relative(target, prop)])
      if (write) {
        fs.mkdirSync(path.dirname(prop), { recursive: true })
        fs.writeFileSync(prop, f.content)
      }
    } else {
      written.push([f.dest, f.module])
      if (write) {
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, f.content)
        if (f.importInto) addImport(expand(f.importInto), file)
      }
    }
  }

  for (const [d, m] of written) console.log(`  + ${pad(d, 48)} (${m})`)
  for (const [d, m, p] of proposed) console.log(`  ~ ${pad(d, 48)} (${m}) exists; proposal at ${p}`)
  for (const [d, m, n] of skipped) console.log(`  · ${pad(d, 48)} (${m}) ${n}`)

  const skills = [...new Set(ids.flatMap(id => mods[id].skills ?? []))].sort()
  console.log('\nskills:  ' + (skills.join(', ') || 'none'))
  console.log('plugins: ' + pluginsFor(ids, mods).join(', '))
  const recs = recommendsFor(ids, mods)
  if (recs.length) {
    console.log('\nrecommended from elsewhere:')
    for (const r of recs) console.log(`  ${pad(r.skill, 16)} ${r.install}`)
  }

  if (write) {
    const man = path.join(target, '.vibecoding', 'manifest.json')
    fs.mkdirSync(path.dirname(man), { recursive: true })
    const { today, dir_name: _d, ...kept } = params
    fs.writeFileSync(man, JSON.stringify({ vibecoding: gitRev(), applied: today, modules: ids, params: kept }, null, 2) + '\n')
    console.log(`\nwrote ${path.relative(target, man)}`)
    if (proposed.length) console.log('existing files were left alone; merge the proposals (vibecoding:adopt does it with judgment).')
  } else if (apply) console.log('\n(dry run: nothing written)')
}

function cmdLint (args) {
  const { notes, problems } = lint(args._[1] ?? '.')
  for (const n of notes) console.log(`  ok   ${n}`)
  for (const p of problems) console.log(`  FAIL ${p}`)
  console.log(`\n${problems.length} problem(s)`)
  process.exitCode = problems.length ? 1 : 0
}

function cmdCatalog (args) {
  const out = path.resolve(args.out ?? path.join(ROOT, 'catalog.json'))
  const data = catalog()
  fs.writeFileSync(out, JSON.stringify(data, null, 1) + '\n')
  console.log(`wrote ${out} (${data.modules.length} modules, ${data.plugins.reduce((n, p) => n + p.skills.length, 0)} skills)`)
}

try {
  const args = parse(process.argv.slice(2))
  const cmd = args._[0]
  if (args.help || !cmd) {
    console.log(USAGE)
    process.exitCode = cmd || args.help ? 0 : 2
  } else {
    const run = { list: cmdList, show: cmdShow, plan: a => cmdPlan(a, false), apply: a => cmdPlan(a, true), lint: cmdLint, catalog: cmdCatalog }[cmd]
    if (!run) throw new VibeError(`unknown command '${cmd}'. Try \`vibe --help\`.`)
    run(args)
  }
} catch (e) {
  if (e instanceof VibeError) {
    console.error(`vibe: ${e.message}`)
    process.exitCode = 2
  } else throw e
}
