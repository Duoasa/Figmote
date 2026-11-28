import test from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { LOCAL_TOOLS } from '../index.mjs'
const run = promisify(execFile)
const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url))
test('bundled help works without a service or canvas and covers the complete tool catalog', async (t) => {
  const home = await mkdtemp('/tmp/figmote-guide-')
  t.after(() => rm(home, { recursive: true, force: true }))
  const options = { cwd: home, env: { ...process.env, FIGMOTE_HOME: home, FIGMOTE_SESSION: '' } }
  const read = async (...args) => (await run(process.execPath, [cli, 'guide', ...args], options)).stdout
  assert.match(await read(), /Figmote 使用指南/)
  for (const topic of ['help-connection', 'help-design', 'help-motion', 'help-troubleshooting', 'builder-batch', 'design-to-code']) {
    assert.ok((await read(topic)).length > 300)
  }
  const features = await read('help-features')
  for (const tool of LOCAL_TOOLS) {
    const section = features.split('`' + tool.name + '`')[1]?.split('\n## ')[0]
    assert.ok(section, tool.name)
    for (const field of ['用途：', '提示词：', '条件与边界：']) assert.ok(section.includes(field), tool.name + field)
  }
  await assert.rejects(() => read('../../package'), /Available guide topics/)
  await assert.rejects(() => read('user-guide', 'unexpected'), /Available guide topics/)
  assert.deepEqual(await readdir(home), [], 'help must not create service, pairing or canvas state')
})
