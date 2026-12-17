import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseSkyPreference, resolveSky } from '../src/client/sky.ts'

test('invalid stored preferences fall back to auto', () => {
  assert.equal(parseSkyPreference(null), 'auto')
  assert.equal(parseSkyPreference('invalid'), 'auto')
  assert.equal(parseSkyPreference('day'), 'day')
  assert.equal(parseSkyPreference('night'), 'night')
})

test('auto follows only the resolved color scheme', () => {
  assert.equal(resolveSky('auto', 'light'), 'day')
  assert.equal(resolveSky('auto', 'dark'), 'night')
})

test('manual sky overrides the color scheme without changing it', () => {
  assert.equal(resolveSky('day', 'dark'), 'day')
  assert.equal(resolveSky('night', 'light'), 'night')
})
