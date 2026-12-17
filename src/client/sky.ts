export type ModelPickerSkyPreference = 'auto' | 'day' | 'night'
export type ModelPickerSky = 'day' | 'night'

export const SKY_PREFERENCES: readonly { id: ModelPickerSkyPreference; label: string }[] = [
  { id: 'auto', label: '自动' },
  { id: 'day', label: '白天' },
  { id: 'night', label: '星空' },
]

export function parseSkyPreference(value: unknown): ModelPickerSkyPreference {
  return value === 'day' || value === 'night' ? value : 'auto'
}

export function resolveSky(preference: ModelPickerSkyPreference, colorScheme: 'light' | 'dark'): ModelPickerSky {
  if (preference === 'auto') return colorScheme === 'dark' ? 'night' : 'day'
  return preference
}
