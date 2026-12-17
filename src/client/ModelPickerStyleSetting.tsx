import React, { useId } from 'react'
import { resolveSky, setSkyPreference, SKY_PREFERENCES, useSkyPreference } from './preferences'
import type { ThemeSnapshotLike } from './ModelPicker'

export interface ModelPickerStyleSettingProps {
  useTheme: <Selected>(selector: (snapshot: ThemeSnapshotLike) => Selected) => Selected
}

export function ModelPickerStyleSetting({ useTheme }: ModelPickerStyleSettingProps) {
  const preference = useSkyPreference()
  const colorScheme = useTheme(snapshot => snapshot.active.colorScheme === 'dark' ? 'dark' : 'light')
  const sky = resolveSky(preference, colorScheme)
  const id = useId()
  const titleId = `${id}-title`
  const radioName = `reasoning-slider-model-picker-style-${id}`

  return (
    <div className="rsm-settingRow" data-color={colorScheme} data-sky={sky}>
      <span id={titleId} className="rsm-settingTitle">模型选择器</span>
      <div className="rsm-segmented" role="radiogroup" aria-labelledby={titleId}>
        {SKY_PREFERENCES.map(option => {
          const inputId = `${id}-${option.id}`
          return (
            <label key={option.id} htmlFor={inputId} className="rsm-segmentedOption">
              <input
                id={inputId}
                type="radio"
                name={radioName}
                value={option.id}
                checked={preference === option.id}
                onChange={() => setSkyPreference(option.id)}
              />
              <span>{option.label}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
