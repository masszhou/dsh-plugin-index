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
  for (const name of ['dsh-zhiliang-style', 'dsh-context', 'dsh-favorite-artifacts', 'dsh-claude-review', 'dsh-session-report', 'dsh-agent-mail', 'dsh-goals-alignment']) assert.ok(names.has(name))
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

test('Claude review keeps the installed package name and repository root for updates', () => {
  const review = index.plugins.find(p => p.name === 'dsh-claude-review')
  assert.equal(review.title.zh, 'Claude 独立审阅')
  assert.equal(review.versions[0].source.url, 'https://github.com/masszhou/dsh-independent-review.git')
  assert.equal(review.versions[0].source.path, undefined)
  assert.ok(review.icon.startsWith('data:image/svg+xml;base64,'))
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
    if (plugin.name === 'dsh-agent-mail') {
      assert.equal(pinnedGitOrigin(spec), 'github.com/masszhou/dsh-agent-mail#')
      assert.equal(plugin.title.zh, '任务委托')
    }
    if (plugin.name === 'dsh-session-report') {
      assert.equal(pinnedGitOrigin(spec), 'github.com/masszhou/dsh-session-report#')
    }
    if (plugin.name === 'dsh-goals-alignment') {
      assert.equal(pinnedGitOrigin(spec), 'github.com/masszhou/dsh-goals-alignment#')
      assert.equal(plugin.title.zh, '目标对齐')
    }
    if (plugin.name === 'dsh-claude-review') {
      assert.equal(pinnedGitOrigin(spec), 'github.com/masszhou/dsh-independent-review#')
    }
    assert.equal(evaluatePluginCompatibility({ name: plugin.name, ...target }), undefined)
  }
})
