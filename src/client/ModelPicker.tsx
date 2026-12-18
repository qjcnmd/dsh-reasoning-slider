import React, {
  useEffect, useId, useLayoutEffect, useRef, useState,
  type KeyboardEvent as ReactKeyboardEvent, type ReactNode,
} from 'react'
import { EffortSlider } from './EffortSlider'
import { resolveSky, useSkyPreference } from './preferences'

export interface PickerEffort {
  id: string
  name: string
}

export interface PickerModel {
  id: string
  name?: string
  description?: string
  reasoning?: {
    efforts?: readonly PickerEffort[]
    defaultEffort?: string
  }
}

export interface PickerGroup {
  id: string
  name?: string
  models: readonly PickerModel[]
}

export interface PickerSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface PickerDirectoryState {
  current: PickerSelection | null
  groups: readonly PickerGroup[]
  status: 'idle' | 'loading' | 'ready' | 'selecting' | 'error' | string
  error: string | null
}

export interface PickerDirectory {
  store: {
    getSnapshot(): PickerDirectoryState
    subscribe(listener: () => void): () => void
  }
  load(): Promise<unknown>
  select(selection: PickerSelection): Promise<unknown>
  resetConnected?: () => void
}

export type ThemeSnapshotLike = {
  active: { colorScheme: 'light' | 'dark' }
}

export interface ModelPickerProps {
  directory: PickerDirectory
  locked?: boolean
  useTheme: <Selected>(selector: (snapshot: ThemeSnapshotLike) => Selected) => Selected
  subscribeConnectionReset: (listener: () => void) => () => void
}

interface ModelChoice {
  group: PickerGroup
  model: PickerModel
}

const NO_EFFORTS: readonly PickerEffort[] = []
const modelFocusOrder = ['.sg-option[aria-pressed=true]:not(:disabled)', '.sg-option:not(:disabled)'] as const

function navigateList(key: string, buttons: HTMLElement[]): boolean {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key) || buttons.length === 0) return false
  const index = buttons.indexOf(document.activeElement as HTMLElement)
  let next = index
  if (key === 'Home') next = 0
  else if (key === 'End') next = buttons.length - 1
  else if (index < 0) next = key === 'ArrowDown' ? 0 : buttons.length - 1
  else next = (index + (key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
  buttons[next]?.focus()
  return true
}

function syncChosenPill(list: HTMLDivElement) {
  const row = list.querySelector<HTMLElement>('.sg-option[aria-pressed=true]')
  if (!row || row.offsetHeight === 0) {
    list.dataset.hasChosen = 'false'
    return
  }
  list.dataset.hasChosen = 'true'
  list.style.setProperty('--chosen', `${row.offsetTop}px`)
  list.style.setProperty('--chosen-h', `${row.offsetHeight}px`)
}

function CheckIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function ModelPicker({
  directory, locked, useTheme, subscribeConnectionReset,
}: ModelPickerProps) {
  const preference = useSkyPreference()
  const colorScheme = useTheme(snapshot => snapshot.active.colorScheme === 'dark' ? 'dark' : 'light')
  const sky = resolveSky(preference, colorScheme)

  const [state, setState] = useState<PickerDirectoryState>(() => directory.store.getSnapshot())
  const [open, setOpen] = useState(false)
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const popupId = useId()
  const popup = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const listWrap = useRef<HTMLDivElement>(null)
  const groupsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => setState(directory.store.getSnapshot())
    update()
    return directory.store.subscribe(update)
  }, [directory])

  const reload = () => {
    void Promise.resolve(directory.load()).catch(() => {})
  }

  useEffect(() => {
    reload()
  }, [directory])

  useEffect(() => subscribeConnectionReset(() => {
    directory.resetConnected?.()
    reload()
  }), [directory, subscribeConnectionReset])

  const placePopover = (node: HTMLElement) => {
    const rect = trigger.current?.getBoundingClientRect()
    if (!rect) return
    // offsetWidth is the layout width. The opening scale transform shrinks
    // getBoundingClientRect(), which would shift the fixed left edge on every open.
    const measured = node.offsetWidth || parseFloat(getComputedStyle(node).width) || 244
    const width = Math.min(measured, window.innerWidth - 16)
    node.style.left = `${Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8)}px`
    node.style.bottom = `${window.innerHeight - rect.top + 8}px`
  }

  useEffect(() => {
    const node = popup.current
    if (!node) return
    const onBeforeToggle = (event: Event) => {
      if ((event as Event & { newState?: string }).newState === 'open') placePopover(node)
    }
    const onToggle = (event: Event) => {
      const nextOpen = (event as Event & { newState?: string }).newState === 'open'
      if (nextOpen) placePopover(node)
      setOpen(nextOpen)
      if (!nextOpen) setPreviewIndex(null)
    }
    node.addEventListener('beforetoggle', onBeforeToggle)
    node.addEventListener('toggle', onToggle)
    return () => {
      node.removeEventListener('beforetoggle', onBeforeToggle)
      node.removeEventListener('toggle', onToggle)
    }
  }, [])

  useLayoutEffect(() => {
    if (open && popup.current) placePopover(popup.current)
  }, [open, state.groups])

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (popup.current) placePopover(popup.current) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  // Focus the current model when the top-layer popover opens; restore the trigger only
  // when the browser's light dismiss removed focus from inside the picker.
  useEffect(() => {
    if (!open) return
    const menu = popup.current
    if (!menu) return
    for (const selector of modelFocusOrder) {
      const target = menu.querySelector<HTMLElement>(selector)
      if (target) {
        target.focus({ preventScroll: true })
        break
      }
    }
    return () => {
      if (trigger.current && menu.contains(document.activeElement)) {
        trigger.current.focus({ preventScroll: true })
      }
    }
  }, [open])

  // Directory refreshes can recreate all groups after an effort change.
  // Center the list only when opening or when its row order changes.
  const rowOrder = JSON.stringify(state.groups.map(group => [group.id, ...group.models.map(model => model.id)]))

  // Sync the glass hover highlight, sliding selection pill, feathered scroll edges,
  // and inertial drag scrolling for the model list.
  useLayoutEffect(() => {
    if (!open) return
    const root = listWrap.current
    const list = groupsRef.current
    if (!root || !list) return

    let drag: { pointerId: number; start: number; top: number; speed: number; time: number; y: number } | null = null
    let coastFrame = 0
    let alignFrame = 0
    let readyFrame = 0
    let dragged = false
    delete root.dataset.ready

    const center = (row: HTMLElement) => row.offsetTop + row.offsetHeight / 2 - list.clientHeight / 2

    const updateEdges = () => {
      list.dataset.top = String(list.scrollTop <= 2)
      list.dataset.bottom = String(list.scrollTop + list.clientHeight >= list.scrollHeight - 2)
    }

    const clearDrag = () => {
      drag = null
      delete root.dataset.held
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) return
      cancelAnimationFrame(coastFrame)
      dragged = false
      if (!(event.target instanceof Element) || !event.target.closest('.sg-option')) return
      drag = { pointerId: event.pointerId, start: event.clientY, top: list.scrollTop, speed: 0, time: event.timeStamp, y: event.clientY }
    }

    const onPointerMove = (event: PointerEvent) => {
      const row = event.target instanceof Element ? event.target.closest<HTMLElement>('.sg-option') : null
      if (row) {
        list.style.setProperty('--hover', `${row.offsetTop}px`)
        list.style.setProperty('--hover-h', `${row.offsetHeight}px`)
        root.dataset.over = 'true'
      } else {
        delete root.dataset.over
      }
      if (!drag || event.pointerId !== drag.pointerId) return
      if (event.pointerType === 'mouse' && (event.buttons & 1) === 0) {
        clearDrag()
        dragged = false
        return
      }
      if (!dragged) {
        if (Math.abs(event.clientY - drag.start) < 4) return
        dragged = true
        list.setPointerCapture(event.pointerId)
        root.dataset.held = 'true'
      }
      list.scrollTop = drag.top + drag.start - event.clientY
      drag.speed = (drag.y - event.clientY) / Math.max(8, event.timeStamp - drag.time)
      drag.time = event.timeStamp
      drag.y = event.clientY
    }

    const onPointerEnd = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.pointerId) return
      const stateSnapshot = drag
      clearDrag()
      if (dragged && event.type === 'pointerup' && event.timeStamp - stateSnapshot.time < 70) {
        let speed = Math.max(-32, Math.min(32, stateSnapshot.speed * 14))
        const coast = () => {
          list.scrollTop += speed
          speed *= 0.86
          if (Math.abs(speed) > 0.6) coastFrame = requestAnimationFrame(coast)
        }
        coast()
      }
    }

    const onLostCapture = () => clearDrag()

    const onClickCapture = (event: MouseEvent) => {
      if (dragged && event.detail > 0) {
        event.preventDefault()
        event.stopPropagation()
      }
      dragged = false
    }

    const onPointerLeave = () => delete root.dataset.over
    const onWheel = () => {
      cancelAnimationFrame(coastFrame)
      onPointerLeave()
    }

    list.addEventListener('pointerdown', onPointerDown, true)
    list.addEventListener('pointermove', onPointerMove, true)
    list.addEventListener('lostpointercapture', onLostCapture)
    window.addEventListener('pointerup', onPointerEnd)
    window.addEventListener('pointercancel', onPointerEnd)
    list.addEventListener('click', onClickCapture, true)
    list.addEventListener('wheel', onWheel, true)
    list.addEventListener('pointerleave', onPointerLeave)
    list.addEventListener('scroll', updateEdges)

    const selectedRow = list.querySelector<HTMLElement>('.sg-option[aria-pressed=true]')
    if (selectedRow) list.scrollTop = center(selectedRow)
    updateEdges()
    syncChosenPill(list)
    alignFrame = requestAnimationFrame(() => {
      if (selectedRow) list.scrollTop = center(selectedRow)
      updateEdges()
      syncChosenPill(list)
      readyFrame = requestAnimationFrame(() => {
        root.dataset.ready = 'true'
      })
    })

    return () => {
      cancelAnimationFrame(coastFrame)
      cancelAnimationFrame(alignFrame)
      cancelAnimationFrame(readyFrame)
      list.removeEventListener('pointerdown', onPointerDown, true)
      list.removeEventListener('pointermove', onPointerMove, true)
      list.removeEventListener('lostpointercapture', onLostCapture)
      window.removeEventListener('pointerup', onPointerEnd)
      window.removeEventListener('pointercancel', onPointerEnd)
      list.removeEventListener('click', onClickCapture, true)
      list.removeEventListener('wheel', onWheel, true)
      list.removeEventListener('pointerleave', onPointerLeave)
      list.removeEventListener('scroll', updateEdges)
      list.style.removeProperty('--hover')
      list.style.removeProperty('--hover-h')
      delete root.dataset.held
      delete root.dataset.ready
      delete root.dataset.over
    }
  }, [open, rowOrder])

  const current = state.current
  const currentGroup = state.groups.find(group => group.id === current?.provider)
  const currentModel = currentGroup?.models.find(model => model.id === current?.model)
  const currentChoice = currentGroup && currentModel ? { group: currentGroup, model: currentModel } : null

  const selectedKey = currentChoice && current ? `${current.provider}\0${current.model}` : ''
  useEffect(() => { setPreviewIndex(null) }, [selectedKey, open])

  useLayoutEffect(() => {
    if (!open || !groupsRef.current) return
    syncChosenPill(groupsRef.current)
  }, [open, selectedKey])

  const reasoning = currentChoice?.model.reasoning
  const efforts = reasoning?.efforts ?? NO_EFFORTS
  const effectiveEffort = current?.reasoningEffort ?? reasoning?.defaultEffort
  let effortLabel: string | undefined
  if (reasoning === undefined) {
    effortLabel = undefined
  } else if (effectiveEffort !== undefined) {
    effortLabel = efforts.find(level => level.id === effectiveEffort)?.name ?? String(effectiveEffort)
  } else if (efforts.length > 0) {
    effortLabel = efforts[Math.floor(efforts.length / 2)]?.name
  } else {
    effortLabel = undefined
  }
  const resolvedEffortIndex = efforts.findIndex(level => level.id === effectiveEffort)
  const resolvedIndex = resolvedEffortIndex < 0
    ? (efforts.length > 0 ? Math.floor(efforts.length / 2) : 0)
    : resolvedEffortIndex
  const sliderIndex = previewIndex ?? resolvedIndex
  const variants = efforts.map(level => level.name)
  const busy = state.status === 'selecting'
  const switchingDisabled = busy || Boolean(locked)

  const chooseModel = (choice: ModelChoice) => {
    if (switchingDisabled) return
    if (current && current.provider === choice.group.id && current.model === choice.model.id) return
    const targetReasoning = choice.model.reasoning
    const targetEfforts = targetReasoning?.efforts ?? NO_EFFORTS
    let effort: string | undefined
    if (current?.reasoningEffort && targetEfforts.some(level => level.id === current?.reasoningEffort)) {
      effort = current.reasoningEffort
    } else if (targetReasoning?.defaultEffort !== undefined) {
      effort = targetReasoning.defaultEffort
    } else if (targetEfforts.length > 0) {
      effort = targetEfforts[Math.floor(targetEfforts.length / 2)]?.id
    }
    const selection: PickerSelection = { provider: choice.group.id, model: choice.model.id }
    if (effort !== undefined) selection.reasoningEffort = effort
    void Promise.resolve(directory.select(selection)).catch(() => {})
  }

  const chooseEffort = async (position: number) => {
    if (switchingDisabled || !current) return
    const index = Math.round(position)
    const effort = efforts[index]
    if (effort === undefined || effectiveEffort === effort.id) return
    setPreviewIndex(index)
    try {
      await directory.select({ provider: current.provider, model: current.model, reasoningEffort: effort.id })
    } catch {
      // The directory keeps a failed selection on its store; clearing the local preview
      // returns the thumb to the last accepted effort.
    } finally {
      setPreviewIndex(null)
    }
  }

  const closePopover = (restoreFocus: boolean) => {
    const node = popup.current
    if (!node?.matches(':popover-open')) return
    node.hidePopover()
    if (restoreFocus) trigger.current?.focus({ preventScroll: true })
  }

  const onRootKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closePopover(true)
      return
    }
    if (event.target instanceof HTMLInputElement) return
    const list = groupsRef.current
    if (!list) return
    if (navigateList(event.key, [...list.querySelectorAll<HTMLElement>('.sg-option:not(:disabled)')])) {
      event.preventDefault()
    }
  }

  const modelLabel = currentChoice ? (currentChoice.model.name ?? currentChoice.model.id) : '选择模型'
  const groups = state.groups
  const multipleProviders = groups.length > 1
  const loadingEl = groups.length === 0 && state.status === 'loading'
    ? <div className="rsm-status">正在加载模型…</div>
    : null
  const errorEl = state.error !== null
    ? (
        <div className="rsm-error" role="alert">
          <span>模型操作失败：{state.error}</span>
          <button type="button" className="rsm-retry" onClick={reload}>重试</button>
        </div>
      )
    : null
  const emptyEl = state.status === 'ready' && groups.length === 0
    ? <div className="rsm-empty">没有可用的模型。</div>
    : null

  return (
    <div
      className="rsm-root"
      data-color={colorScheme}
      onKeyDown={onRootKeyDown}
    >
      <button
        ref={trigger}
        type="button"
        className="sg-trigger"
        disabled={locked === true}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={popupId}
        title={effortLabel === undefined ? modelLabel : `${modelLabel} · ${effortLabel}`}
        popoverTarget={popupId}
        onClick={() => { if (!open) reload() }}
      >
        <span className="sg-triggerLabel">{modelLabel}</span>
        {effortLabel !== undefined && <span className="sg-triggerEffort">{effortLabel}</span>}
      </button>

      <div
        ref={popup}
        id={popupId}
        popover="auto"
        className="model-popover"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="sg-card" data-sky={sky}>
          <div className="sg-menu" role="dialog" aria-label="模型与推理强度">
            {loadingEl}
            {errorEl}
            <div className="sg-modelView">
              <div ref={listWrap} className="sg-listWrap">
                <div className="sg-listViewport">
                  <div ref={groupsRef} className="sg-groups">
                    {groups.map(group => (
                      <section key={group.id} className="sg-group" aria-label={group.name}>
                        {multipleProviders && (
                          <div className="sg-groupTitle">{group.name ?? group.id}</div>
                        )}
                        <div className="sg-groupItems">
                          {group.models.map(model => {
                            const isSelected = currentChoice?.group.id === group.id && currentChoice.model.id === model.id
                            return (
                              <button
                                key={model.id}
                                type="button"
                                aria-pressed={isSelected}
                                disabled={locked}
                                aria-disabled={switchingDisabled}
                                title={busy ? '正在应用选择…' : (model.description ?? model.name ?? model.id)}
                                className="sg-option"
                                onClick={() => chooseModel({ group, model })}
                              >
                                <span className="sg-modelName">{model.name ?? model.id}</span>
                                {isSelected && <span className="sg-check"><CheckIcon /></span>}
                              </button>
                            )
                          })}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {emptyEl}
            {currentChoice !== null && (
              <div className="sg-effortDivider">
                <EffortSlider
                  variants={variants}
                  selectedIndex={sliderIndex}
                  disabled={locked}
                  busy={busy}
                  sky={sky}
                  onCommit={index => { void chooseEffort(index) }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
