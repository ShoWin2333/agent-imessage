import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const { satisfies } = require('semver')
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const market = JSON.parse(readFileSync(new URL('../market/index.json', import.meta.url), 'utf8'))
const matches = (version: string, range: string) => satisfies(version, range, { includePrerelease: true })

it('admits updates on the compatible DSH line without admitting the next prerelease line', () => {
  const range = manifest.engines.dsh
  for (const version of ['0.2.3-alpha.2', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0-rc.3', '0.3.0', '0.3.1']) {
    expect(matches(version, range), version).toBe(true)
  }
  for (const version of ['0.2.3-alpha.3', '0.3.0-alpha.1', '0.4.0-alpha.1', '0.4.0']) {
    expect(matches(version, range), version).toBe(false)
  }
  for (const [name, peerRange] of Object.entries(manifest.peerDependencies)) {
    if (name.startsWith('@deepseek-ai/dsh-')) expect(peerRange, name).toBe(range)
  }
})

it('selects the prebuilt Git release on rc.2 and never falls back to historical npm builds on 0.3', () => {
  const plugin = market.plugins.find((entry: { name: string }) => entry.name === manifest.name)
  const latest = plugin.versions.find((entry: { version: string }) => entry.version === plugin['dist-tags'].latest)
  expect(latest.version).toBe(manifest.version)
  expect(latest.engines.dsh).toBe(manifest.engines.dsh)
  expect(latest.source.type).toBe('git')
  expect(latest.source.commit).toMatch(/^[a-f0-9]{40}$/)
  for (const entry of plugin.versions.filter((row: { source: {type: string} }) => row.source.type === 'npm')) {
    expect(matches('0.3.0-rc.2', entry.engines.dsh), entry.version).toBe(false)
  }
})
