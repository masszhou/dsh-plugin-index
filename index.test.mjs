import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import { pathToFileURL } from 'node:url'

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))
const index = read('index.json')
const pins = read('releases.json')
const checkout = process.env.DSH_CHECKOUT

test('each plugin has a single exact Git target matching the release list', () => {
  assert.equal(index.format, 1)
  assert.equal(index.plugins.length, pins.length)
  const names = new Set(index.plugins.map(plugin => plugin.name))
  assert.equal(names.size, pins.length)
  for (const name of ['dsh-zhiliang-style', 'dsh-context', 'dsh-favorite-artifacts']) assert.ok(names.has(name))
  for (const [i, plugin] of index.plugins.entries()) {
    const { repository, commit } = pins[i]
    assert.match(commit, /^[a-f0-9]{40}$/)
    assert.equal(plugin.versions.length, 1)
    const [target] = plugin.versions
    assert.deepEqual(target.source, { type: 'git', url: 'https://github.com/masszhou/' + repository + '.git', commit })
    assert.match(target.version, /^\d+\.\d+\.\d+$/)
    assert.ok(target.engines.dsh && target.publishTimestamp > 0)
    for (const locale of ['zh', 'en']) assert.ok(plugin.title[locale] && plugin.description[locale])
  }
})

test('DSH accepts the index and resolves compatible pinned installs', { skip: !checkout }, async () => {
  const load = path => import(pathToFileURL(resolve(checkout, 'packages', path, 'lib/index.js')))
  const { parseMarketIndex, marketInstallTarget } = await load('util/plugin-market-index')
  const { evaluatePluginCompatibility } = await load('boot/app-boot')
  const { pinnedGitOrigin } = await load('boot/plugin-manager')
  const parsed = parseMarketIndex(index, 'git+https://github.com/masszhou/dsh-plugin-index.git')
  for (const plugin of parsed.plugins) {
    const [target] = plugin.versions
    const { spec } = marketInstallTarget(plugin.name, target)
    assert.equal(spec, 'git+' + target.source.url + '#' + target.source.commit)
    assert.ok(pinnedGitOrigin(spec))
    assert.equal(evaluatePluginCompatibility({ name: plugin.name, ...target }), undefined)
  }
})
