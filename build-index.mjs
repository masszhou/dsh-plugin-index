import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const here = import.meta.dirname
const pins = JSON.parse(readFileSync(new URL('releases.json', import.meta.url)))
const output = new URL('index.json', import.meta.url)

function listing({ repository, commit, title: labels, description: summaries }) {
  assert.match(repository, /^dsh-[a-z0-9-]+$/)
  assert.match(commit, /^[a-f0-9]{40}$/)
  const git = (...args) => execFileSync('git', ['-C', '../' + repository, ...args], { cwd: here, encoding: 'utf8' }).trim()
  const read = path => git('show', commit + ':' + path)
  const files = new Set(git('ls-tree', '-r', '--name-only', commit).split('\n'))
  const pkg = JSON.parse(read('package.json'))
  const homepage = 'https://github.com/masszhou/' + repository
  const url = homepage + '.git'
  assert.equal(pkg.repository.url, 'git+' + url)
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
  assert.ok(!pkg.scripts, repository + ' must ship without scripts')
  const host = pkg.exports['.']
  const entries = [pkg.dsh.bundle.patch, typeof host === 'string' ? host : host.default]
  if (pkg.dsh.client) entries.push(pkg.exports['./client'])
  for (const path of entries) assert.ok(files.has(path.replace(/^\.\//, '')), 'Missing ' + path)
  const title = {}
  const description = {}
  for (const path of files) {
    const language = /^locale\/([a-z]+)\.json$/.exec(path)?.[1]
    if (!language) continue
    const { meta } = JSON.parse(read(path))
    assert.ok(meta.title && meta.description)
    if (meta.detail) assert.ok(files.has(meta.detail), 'Missing ' + meta.detail)
    title[language] = labels?.[language] ?? meta.title
    description[language] = summaries?.[language] ?? meta.description
  }
  assert.ok(title.en && title.zh)
  const icon = Buffer.from(read('icon.svg'))
  assert.ok(icon.length <= 32768)
  return {
    name: pkg.name, title, description, homepage, repository: { url: homepage },
    icon: 'data:image/svg+xml;base64,' + icon.toString('base64'),
    versions: [{
      version: pkg.version,
      publishTimestamp: Number(git('show', '-s', '--format=%ct', commit)),
      source: { type: 'git', url, commit },
      engines: { dsh: pkg.engines.dsh },
    }],
  }
}

const plugins = pins.map(listing)
assert.equal(new Set(plugins.map(p => p.name)).size, plugins.length)
const index = { format: 1, title: { en: 'Zhiliang’s DSH plugins', zh: '志良的 DSH 插件' }, plugins }
const json = JSON.stringify(index, null, 2) + '\n'
if (process.argv.includes('--check')) {
  assert.ok(readFileSync(output, 'utf8') === json, 'Run node build-index.mjs to refresh index.json')
} else {
  writeFileSync(output, json)
}
