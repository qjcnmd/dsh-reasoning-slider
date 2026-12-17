import { build } from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = (path) => resolve(root, 'lib', path)

const client = await build({
  absWorkingDir: root,
  entryPoints: ['src/client/index.tsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'chrome120',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  external: ['react'],
  loader: { '.css': 'text' },
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'info',
})

const compiled = client.outputFiles[0].text
const wrapped = [
  'window.__ModuleLoader__.load({',
  '  id: "reasoning-slider",',
  '  factory: (require) => {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  compiled,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

const host = await build({
  absWorkingDir: root,
  entryPoints: ['src/index.ts'],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'info',
})

await mkdir(dirname(output('client.js')), { recursive: true })
await writeFile(output('client.js'), wrapped, 'utf8')
await writeFile(output('index.js'), host.outputFiles[0].text, 'utf8')

const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
console.log(`built ${manifest.name}@${manifest.version}: lib/client.js (${Buffer.byteLength(wrapped)} bytes), lib/index.js (${host.outputFiles[0].text.length} bytes)`)
