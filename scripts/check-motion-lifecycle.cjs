const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { runInNewContext } = require('node:vm')
const ts = require('typescript')

const source = readFileSync(join(__dirname, '../src/App.tsx'), 'utf8')
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: false,
  },
}).outputText
const deferred = () => {
  let resolve, reject
  const promise = new Promise((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}
const settle = () => new Promise(setImmediate)

function fixture() {
  const imports = deferred(), mounting = deferred()
  const effects = [], manualAtEvaluation = []
  const window = {}, main = {}
  const state = { mounts: 0, activeListeners: 0, refreshes: 0 }
  const moments = {
    async mountAll(root) {
      assert.equal(root, main)
      state.mounts += 1
      await mounting.promise
      state.activeListeners = 2
    },
    unmountAll(root) {
      assert.equal(root, main)
      state.activeListeners = 0
    },
  }
  const context = {
    exports: {}, window,
    document: { querySelector: (selector) => selector === 'main' ? main : null },
    require(id) {
      if (id === 'react') return { useEffect: (effect) => effects.push(effect) }
      if (id === 'react-router-dom') return { useLocation: () => ({ pathname: '/habeeb' }) }
      if (id === 'react/jsx-runtime') return { jsx() {}, jsxs() {} }
      if (id.startsWith('./pages/')) return {}
      if (id.startsWith('/assets/taste/')) return imports.promise.then(() => {
        manualAtEvaluation.push(window.__momentsManual)
        return id.endsWith('/moments.js') ? moments : { refresh() { state.refreshes += 1 } }
      })
      throw new Error(`Unexpected import: ${id}`)
    },
  }
  runInNewContext(compiled, context, { filename: 'App.cjs' })
  context.exports.default()
  const cleanup = effects[0]()
  return { imports, mounting, cleanup, state, manualAtEvaluation }
}

async function check() {
  const pending = fixture()
  pending.imports.resolve()
  await settle()
  assert.equal(pending.state.mounts, 1)
  pending.cleanup()
  pending.mounting.resolve()
  await settle()
  assert.equal(pending.state.activeListeners, 0, 'Pending mount must be disposed after completion')
  assert.deepEqual(pending.manualAtEvaluation, [true, true], 'Manual mode must precede module evaluation')

  const mounted = fixture()
  mounted.imports.resolve()
  mounted.mounting.resolve()
  await settle()
  assert.equal(mounted.state.mounts, 1)
  assert.equal(mounted.state.refreshes, 1)
  assert.equal(mounted.state.activeListeners, 2)
  mounted.cleanup()
  assert.equal(mounted.state.activeListeners, 0, 'Completed mount must be disposed on cleanup')

  const disposed = fixture()
  disposed.cleanup()
  disposed.imports.resolve()
  await settle()
  assert.equal(disposed.state.mounts, 0, 'Disposed route must not mount when imports finish')
  assert.equal(disposed.state.refreshes, 0)
  assert.deepEqual(disposed.manualAtEvaluation, [true, true])

  const failed = fixture()
  failed.imports.reject(new Error('Optional motion unavailable'))
  await settle()
  failed.cleanup()
  assert.equal(failed.state.mounts, 0)
  assert.equal(failed.state.activeListeners, 0)
  console.log('Motion lifecycle checks passed: mounted cleanup, pending cleanup, disposed imports, manual mode, and import failure.')
}

check().catch((error) => { console.error(error); process.exitCode = 1 })
