import { useSyncExternalStore } from 'react'
import { parseSkyPreference, type ModelPickerSkyPreference } from './sky'

export { resolveSky, SKY_PREFERENCES, type ModelPickerSky, type ModelPickerSkyPreference } from './sky'

const STORAGE_KEY = 'reasoning-slider.model-picker-style.v1'
const listeners = new Set<() => void>()

function readPreference(): ModelPickerSkyPreference {
  if (typeof localStorage === 'undefined') return 'auto'
  try {
    return parseSkyPreference(localStorage.getItem(STORAGE_KEY))
  } catch {
    return 'auto'
  }
}

function subscribePreference(listener: () => void): () => void {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useSkyPreference(): ModelPickerSkyPreference {
  return useSyncExternalStore(subscribePreference, readPreference, () => 'auto')
}

export function setSkyPreference(value: ModelPickerSkyPreference): void {
  const next = parseSkyPreference(value)
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {}
  }
  for (const listener of [...listeners]) listener()
}
