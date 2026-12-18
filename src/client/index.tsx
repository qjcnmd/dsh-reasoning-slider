import React, { Component, useMemo, type ErrorInfo, type ReactNode } from 'react'
import styles from './styles/model-picker.css'
import { ModelPicker, type ModelPickerProps, type PickerDirectory } from './ModelPicker'
import { ModelPickerStyleSetting } from './ModelPickerStyleSetting'

const PLUGIN_ID = 'reasoning-slider'
const STYLE_SELECTOR = `style[data-plugin-css="${PLUGIN_ID}"]`

export const inject = ['slots', 'modelDirectories', 'remote.session', 'theme']

interface ModelDirectoriesLike {
  directoryFor(sessionId: string): PickerDirectory
}

interface SessionsLike {
  subagentAddress?(sessionId: string): unknown
}

interface PickerSeatProps {
  sessionId: string
  locked?: boolean
  useTheme: ModelPickerProps['useTheme']
  modelDirectories: ModelDirectoriesLike
  sessions: SessionsLike | undefined
  subscribeConnectionReset: ModelPickerProps['subscribeConnectionReset']
}

function PickerSeat({
  sessionId, locked, useTheme, modelDirectories, sessions, subscribeConnectionReset,
}: PickerSeatProps) {
  const directory = useMemo(() => modelDirectories.directoryFor(sessionId), [modelDirectories, sessionId])
  const available = sessions?.subagentAddress === undefined || sessions.subagentAddress(sessionId) === undefined
  if (!available) return null
  return (
    <ModelPicker
      key={sessionId}
      directory={directory}
      locked={locked}
      useTheme={useTheme}
      subscribeConnectionReset={subscribeConnectionReset}
    />
  )
}

class SliderErrorBoundary extends Component<{ sessionId: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  private retryTimer: ReturnType<typeof setTimeout> | undefined

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    clearTimeout(this.retryTimer)
    this.retryTimer = setTimeout(() => this.setState({ failed: false }), 1500)
  }

  componentDidUpdate(previousProps: { sessionId: string }) {
    if (previousProps.sessionId !== this.props.sessionId && this.state.failed) this.setState({ failed: false })
  }

  componentWillUnmount() {
    clearTimeout(this.retryTimer)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function installStyles(ctx: any): void {
  if (typeof document === 'undefined') return
  const stale = document.querySelector(STYLE_SELECTOR)
  stale?.remove()
  const tag = document.createElement('style')
  tag.dataset.plugin = PLUGIN_ID
  tag.dataset.pluginCss = PLUGIN_ID
  tag.textContent = styles
  ctx.effect(() => {
    document.head.appendChild(tag)
    return () => tag.remove()
  }, 'reasoning-slider: picker styles')
}

export function apply(ctx: any): void {
  const slots = ctx.get('slots')
  const modelDirectories = ctx.get('modelDirectories') ?? ctx.get('models')
  if (slots === undefined || modelDirectories === undefined) return

  installStyles(ctx)
  const sessions = ctx.get('sessions') as SessionsLike | undefined
  const subscribeConnectionReset = (listener: () => void) => ctx.on('connection/reset', listener)

  slots.inject('conversation.input.model', () => slots.register(
    { name: 'conversation.input.model', priority: -1 },
    (props: any) => (
      <SliderErrorBoundary sessionId={props.sessionId}>
        <PickerSeat
          sessionId={props.sessionId}
          locked={props.locked}
          useTheme={props.useTheme}
          modelDirectories={modelDirectories}
          sessions={sessions}
          subscribeConnectionReset={subscribeConnectionReset}
        />
      </SliderErrorBoundary>
    ),
  ))

  slots.inject('settings.general.item', () => slots.register(
    {
      name: 'settings.general.item',
      id: 'reasoning-slider.model-picker-style',
      order: 12,
      label: '模型选择器风格',
    },
    (props: any) => <ModelPickerStyleSetting useTheme={props.useTheme} />,
  ))
}
