import React, { useEffect, useId, useLayoutEffect, useRef, useState, type MutableRefObject, type PointerEvent } from 'react'

const INSET = 12
const TILE = 220

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const offsetAlong = (ratio: number) => `calc(${INSET}px + (100% - ${2 * INSET}px) * ${ratio})`

const BASE_STARS_FAR = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 53 + 11) % TILE,
  y: 2.2 + ((i * 31) % 10),
  size: (i % 4 === 0 ? 1.05 : 0.72) * 2,
  delay: -(i * 0.37),
}))

const BASE_STARS_NEAR = Array.from({ length: 12 }, (_, i) => ({
  x: (i * 71 + 19) % TILE,
  y: 2.5 + ((i * 43) % 13),
  size: (i % 3 === 0 ? 1.3 : 0.9) * 2,
  delay: -(i * 0.29),
}))

function tiledRidgePath(points: ReadonlyArray<readonly [number, number]>): string {
  const [first, ...rest] = points
  if (first === undefined) return ''
  const segs: string[] = [`M 0 21 V ${first[1]}`]
  for (let tile = 0; tile < 3; tile++) {
    const ox = tile * TILE
    for (const [x, y] of rest) {
      segs.push(`L ${ox + x} ${y}`)
    }
  }
  segs.push('V 21 Z')
  return segs.join(' ')
}

function tiledCloudPath(puffs: string, startY: number): string {
  let d = `M 0 21 V ${startY}`
  for (let tile = 0; tile < 3; tile++) {
    const ox = tile * TILE
    d += ' ' + puffs.replace(/X(\d+(?:\.\d+)?)/g, (_, n: string) => String(ox + Number(n)))
  }
  return d + ' V 21 Z'
}

const FAR_MOUNTAIN_D = tiledRidgePath([
  [0, 14], [24, 10], [50, 13], [78, 8], [108, 13], [136, 9.5], [166, 13.5], [194, 9], [220, 14],
])
const NEAR_MOUNTAIN_D = tiledRidgePath([
  [0, 16.5], [18, 11.5], [38, 15.5], [62, 8.5], [88, 15.5], [114, 10.5], [142, 16], [170, 7.8], [196, 14.5], [220, 16.5],
])
const FAR_CLOUD_D = tiledCloudPath(
  'C X10 16 X15 10.5 X26 10.5 C X34 10.5 X39 5.5 X51 6 C X62 6.5 X67 11.5 X78 12.5 C X88 13.5 X94 15 X106 15 C X118 15 X124 9.5 X136 9.5 C X146 9.5 X152 5 X165 6 C X177 7 X182 12 X194 13.5 C X204 14.8 X212 16 X220 16',
  16,
)
const NEAR_CLOUD_D = tiledCloudPath(
  'C X12 17 X18 12 X30 12.5 C X40 13 X46 8 X60 8.5 C X72 9 X78 14 X92 15 C X104 16 X112 11.5 X126 11.5 C X138 11.5 X144 7.5 X158 8 C X170 8.5 X176 13.5 X190 14.5 C X202 15.5 X210 17 X220 17',
  17,
)

function sphericalMoonPath(illumination: number, cx = 12, cy = 12, r = 10.6): string {
  const p = clamp(illumination)
  const topY = cy - r
  const botY = cy + r
  const k = 1 - 2 * p
  if (Math.abs(k) < 0.005) return `M ${cx},${topY} A ${r},${r} 0 0,1 ${cx},${botY} L ${cx},${topY} Z`
  const rx = Math.max(0.05, r * Math.abs(k))
  const sweep = p < 0.5 ? 0 : 1
  return `M ${cx},${topY} A ${r},${r} 0 0,1 ${cx},${botY} A ${rx.toFixed(3)},${r} 0 0,${sweep} ${cx},${topY} Z`
}

function useAnimatedRatio(target: number, immediate: boolean, currentRef: MutableRefObject<number>): number {
  const [visual, setVisual] = useState(target)
  const rafRef = useRef(0)

  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    if (immediate) return
    const reduced = typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || Math.abs(target - currentRef.current) < 0.0008) {
      currentRef.current = target
      setVisual(target)
      return
    }
    const startVal = currentRef.current
    const delta = target - startVal
    const duration = Math.min(320, Math.max(170, 175 + Math.abs(delta) * 145))
    const startTime = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3.2)
      const next = startVal + delta * eased
      currentRef.current = next
      setVisual(next)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        currentRef.current = target
        setVisual(target)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, immediate])

  // While dragging, `visual` is intentionally not updated. When the pointer
  // is released, keep returning the live ratio until the settle animation
  // publishes its first frame, otherwise the thumb would flash back to its
  // old committed position for one frame.
  return immediate || visual !== currentRef.current ? currentRef.current : visual
}

function MoonSphere({ ratio }: { ratio: number }) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const p = 0.14 + 0.86 * clamp(ratio)
  const litD = sphericalMoonPath(p)
  const craterOpacity = Math.max(0, (p - 0.28) / 0.72) * 0.22
  const glowOpacity = 0.08 + clamp(ratio) * 0.45

  return (
    <svg className="effort-knob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-dark`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#313968" />
          <stop offset="68%" stopColor="#1d2246" />
          <stop offset="100%" stopColor="#131733" />
        </radialGradient>
        <radialGradient id={`${id}-lit`} cx="62%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#fffef8" />
          <stop offset="58%" stopColor="#fff3c6" />
          <stop offset="100%" stopColor="#edd188" />
        </radialGradient>
        <clipPath id={`${id}-clip`}><path data-moon-shape="" d={litD} /></clipPath>
      </defs>
      <g transform="rotate(-18 12 12)">
        <circle cx="12" cy="12" r="10.6" fill={`url(#${id}-dark)`} />
        <circle
          cx="12"
          cy="12"
          r="10.25"
          data-moon-ring=""
          fill="none"
          stroke={`rgba(220,230,255,${(0.22 + glowOpacity * 0.25).toFixed(3)})`}
          strokeWidth="0.7"
        />
        <path data-moon-shape="" d={litD} fill={`url(#${id}-lit)`} />
        <g data-moon-craters="" clipPath={`url(#${id}-clip)`} opacity={craterOpacity.toFixed(3)}>
          <circle cx="9.2" cy="9.4" r="2.7" fill="#c9ab67" />
          <circle cx="15.3" cy="14.6" r="2.2" fill="#c9ab67" />
          <circle cx="14.2" cy="8.1" r="1.4" fill="#c9ab67" />
          <circle cx="8.6" cy="15.2" r="1.3" fill="#c9ab67" />
        </g>
      </g>
    </svg>
  )
}

function NightTrack() {
  return (
    <div className="effort-horizon">
      <div className="effort-parallax-far">
        <div className="effort-strip effort-drift-stars-far">
          {[0, 1, 2].map(tile => BASE_STARS_FAR.map((s, i) => (
            <em
              key={`${tile}-${i}`}
              style={{
                left: `${tile * TILE + s.x}px`,
                top: `${s.y}px`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
              }}
            />
          )))}
        </div>
        <div className="effort-strip effort-drift-far">
          <svg className="effort-strip-art" viewBox="0 0 660 21" preserveAspectRatio="none">
            <path d={FAR_MOUNTAIN_D} fill="#1f2c5b88" />
          </svg>
        </div>
      </div>
      <div className="effort-parallax-near">
        <div className="effort-strip effort-drift-stars-near">
          {[0, 1, 2].map(tile => BASE_STARS_NEAR.map((s, i) => (
            <em
              key={`${tile}-${i}`}
              style={{
                left: `${tile * TILE + s.x}px`,
                top: `${s.y}px`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
              }}
            />
          )))}
        </div>
        <div className="effort-strip effort-drift-near">
          <svg className="effort-strip-art" viewBox="0 0 660 21" preserveAspectRatio="none">
            <path d={NEAR_MOUNTAIN_D} fill="#0e1836d6" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function DayTrack() {
  return (
    <div className="effort-golden-hour">
      <div className="effort-golden-wash" />
      <div className="effort-parallax-far">
        <div className="effort-strip effort-drift-far effort-cloud-far">
          <svg className="effort-strip-art" viewBox="0 0 660 21" preserveAspectRatio="none">
            <path d={FAR_CLOUD_D} fill="rgba(255,250,242,0.72)" />
          </svg>
        </div>
      </div>
      <div className="effort-parallax-near">
        <div className="effort-strip effort-drift-near effort-cloud-near">
          <svg className="effort-strip-art" viewBox="0 0 660 21" preserveAspectRatio="none">
            <path d={NEAR_CLOUD_D} fill="rgba(255,253,248,0.9)" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export interface EffortSliderProps {
  variants: string[]
  selectedIndex: number
  disabled?: boolean
  sky: 'day' | 'night'
  onCommit: (index: number) => void
}

export function EffortSlider({ variants, selectedIndex, disabled, sky, onCommit }: EffortSliderProps) {
  const gesture = useRef<{ left: number; width: number; shift: number; origin: number } | null>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const previewFrame = useRef(0)
  const pendingPreview = useRef<number | null>(null)
  const movingRef = useRef(false)
  const [preview, setPreview] = useState<number | null>(null)
  const [dragMax, setDragMax] = useState(false)
  const [moving, setMoving] = useState(false)
  const [kbdFocus, setKbdFocus] = useState(false)

  const noEffort = variants.length === 0
  const singleTier = variants.length === 1
  const lockedFull = noEffort || singleTier
  const lastIndex = Math.max(1, variants.length - 1)
  const safeSelected = noEffort ? 0 : Math.min(variants.length - 1, Math.max(0, selectedIndex))
  const targetRatio = lockedFull ? 1 : (preview ?? (safeSelected / lastIndex))
  const ratioRef = useRef(targetRatio)
  const visualRatio = useAnimatedRatio(targetRatio, moving, ratioRef)
  const index = lockedFull ? 0 : Math.min(variants.length - 1, Math.max(0, Math.round(targetRatio * lastIndex)))
  const isMax = lockedFull
    || (!moving && preview === null && safeSelected === variants.length - 1)
    || (moving ? dragMax : visualRatio >= 0.995)
  const isDisabled = Boolean(disabled) || lockedFull

  useEffect(() => () => cancelAnimationFrame(previewFrame.current), [])

  // The continuous slider visuals are written straight to the DOM. During a
  // drag React only re-renders when the rounded tier or peak state changes.
  const applyVisuals = (value: number) => {
    const slider = sliderRef.current
    if (!slider) return
    const intensity = clamp(value)
    const cover = slider.querySelector<HTMLElement>('.effort-cover')
    const paint = slider.querySelector<HTMLElement>('.effort-paint')
    const knob = slider.querySelector<HTMLElement>('.effort-knob')
    const knobTrack = slider.querySelector<HTMLElement>('.effort-knob-track')
    if (!cover || !paint || !knob || !knobTrack) return

    cover.style.transform = `translate3d(${offsetAlong(intensity)}, 0, 0)`
    knobTrack.style.transform = `translate3d(${(intensity * 100).toFixed(3)}%, -50%, 0)`
    knob.style.boxShadow = sky === 'night'
      ? `0 2px 6px rgba(10, 16, 44, 0.34), 0 0 ${(2 + 11 * intensity).toFixed(2)}px rgba(255, 240, 186, ${(0.06 + 0.48 * intensity).toFixed(3)})`
      : `0 2px 6px rgba(28, 48, 86, 0.2), 0 0 0 0.5px rgba(28, 48, 86, 0.08), 0 0 ${(3 + 6 * intensity).toFixed(2)}px rgba(255, 214, 112, ${(0.2 + 0.42 * intensity).toFixed(3)})`

    const far = slider.querySelector<HTMLElement>('.effort-parallax-far')
    const near = slider.querySelector<HTMLElement>('.effort-parallax-near')
    if (far) far.style.transform = `translate3d(${(intensity * -10).toFixed(3)}px, 0, 0)`
    if (near) near.style.transform = `translate3d(${(intensity * -24).toFixed(3)}px, 0, 0)`

    if (sky === 'day') {
      paint.style.backgroundSize = `calc(12px + (100cqw - 24px) * ${intensity.toFixed(5)}) 100%`
      const wash = slider.querySelector<HTMLElement>('.effort-golden-wash')
      const cloudFar = slider.querySelector<HTMLElement>('.effort-cloud-far')
      const cloudNear = slider.querySelector<HTMLElement>('.effort-cloud-near')
      if (wash) wash.style.background = `radial-gradient(ellipse at ${(16 + 190 * intensity).toFixed(2)}px 52%, rgba(255, 232, 162, ${(0.32 + 0.52 * intensity).toFixed(3)}), transparent 55%)`
      if (cloudFar) cloudFar.style.opacity = (0.68 - 0.18 * intensity).toFixed(3)
      if (cloudNear) cloudNear.style.opacity = (0.88 - 0.14 * intensity).toFixed(3)
      return
    }

    paint.style.removeProperty('background-size')
    const horizon = slider.querySelector<HTMLElement>('.effort-horizon')
    const starsFar = slider.querySelector<HTMLElement>('.effort-drift-stars-far')
    const starsNear = slider.querySelector<HTMLElement>('.effort-drift-stars-near')
    if (horizon) {
      horizon.style.background = `radial-gradient(circle at ${(12 + 198 * intensity).toFixed(2)}px 50%, rgba(255, 243, 198, ${(0.08 + 0.24 * intensity).toFixed(3)}), transparent 42%), linear-gradient(180deg, rgba(10, 14, 52, ${(0.28 + 0.72 * intensity).toFixed(3)}), rgba(44, 34, 108, ${(0.25 + 0.72 * intensity).toFixed(3)}))`
    }
    const starsOpacity = (0.36 + 0.64 * intensity).toFixed(3)
    if (starsFar) starsFar.style.opacity = starsOpacity
    if (starsNear) starsNear.style.opacity = starsOpacity
    const moon = slider.querySelector<SVGSVGElement>('.effort-knob-svg')
    if (moon) {
      const phase = 0.14 + 0.86 * intensity
      const litPath = sphericalMoonPath(phase)
      moon.querySelectorAll<SVGPathElement>('[data-moon-shape]').forEach(path => path.setAttribute('d', litPath))
      const glow = 0.08 + intensity * 0.45
      moon.querySelector<SVGCircleElement>('[data-moon-ring]')?.setAttribute('stroke', `rgba(220,230,255,${(0.22 + glow * 0.25).toFixed(3)})`)
      moon.querySelector<SVGGElement>('[data-moon-craters]')?.setAttribute('opacity', (Math.max(0, (phase - 0.28) / 0.72) * 0.22).toFixed(3))
    }
  }

  useLayoutEffect(() => { applyVisuals(visualRatio) })

  useEffect(() => {
    const node = sliderRef.current
    if (!node) return
    const onWheel = (event: WheelEvent) => {
      if (isDisabled || event.deltaY === 0) return
      event.preventDefault()
      const next = Math.min(variants.length - 1, Math.max(0, index + (event.deltaY < 0 ? 1 : -1)))
      if (next !== index) onCommit(next)
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [isDisabled, index, variants.length, onCommit])

  const cancelScheduledPreview = () => {
    cancelAnimationFrame(previewFrame.current)
    previewFrame.current = 0
    pendingPreview.current = null
  }

  // Pointer devices can report far faster than the display refreshes. Keep only
  // the newest ratio, paint it in the next frame, and avoid a React render
  // unless the visible tier or peak state actually changes.
  const schedulePreview = (value: number) => {
    pendingPreview.current = value
    if (previewFrame.current !== 0) return
    previewFrame.current = requestAnimationFrame(() => {
      previewFrame.current = 0
      const next = pendingPreview.current
      pendingPreview.current = null
      if (next === null) return
      ratioRef.current = next
      applyVisuals(next)
      const nextTier = lockedFull ? 1 : Math.round(next * lastIndex) / lastIndex
      setPreview(previous => previous !== null && Math.abs(previous - nextTier) < 0.0001 ? previous : nextTier)
      const atMax = next >= 0.995
      setDragMax(previous => previous === atMax ? previous : atMax)
    })
  }

  const readRatio = (event: PointerEvent) => {
    const active = gesture.current
    if (!active) return visualRatio
    return clamp((event.clientX - active.left - active.shift) / active.width)
  }

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (isDisabled || !event.isPrimary || event.button !== 0) return
    event.preventDefault()
    setKbdFocus(false)
    const node = event.currentTarget
    node.setPointerCapture(event.pointerId)
    node.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true })
    const rect = node.getBoundingClientRect()
    const width = Math.max(1, rect.width - 2 * INSET)
    const left = rect.left + INSET
    const delta = event.clientX - left - width * visualRatio
    const onThumb = Math.abs(delta) <= INSET + 4
    gesture.current = { left, width, shift: onThumb ? delta : 0, origin: event.clientX }
    movingRef.current = false
    if (onThumb) {
      const current = clamp(visualRatio)
      setPreview(current)
      setDragMax(current >= 0.995)
    } else {
      const snapped = Math.round(readRatio(event) * lastIndex) / lastIndex
      setPreview(snapped)
      setDragMax(snapped >= 0.995)
    }
  }

  const reset = () => {
    gesture.current = null
    movingRef.current = false
    cancelScheduledPreview()
    setMoving(false)
    setDragMax(false)
    setPreview(null)
  }

  const finish = (event: PointerEvent) => {
    if (!gesture.current) return
    const next = Math.min(variants.length - 1, Math.max(0, Math.round(readRatio(event) * lastIndex)))
    reset()
    if (!isDisabled && next !== safeSelected) onCommit(next)
  }

  return (
    <div
      className="effort"
      data-sky={sky}
      data-kbd={kbdFocus}
      data-max={isMax}
      data-locked={lockedFull}
      data-no-effort={noEffort}
    >
      <div className="effort-head">
        <span className="effort-caption">{noEffort ? '无档位' : '推理强度'}</span>
        {!noEffort && <span key={variants[index]} className="effort-title">{variants[index]}</span>}
      </div>
      <div
        ref={sliderRef}
        className="effort-slider"
        data-down={preview !== null}
        data-drag={moving}
        data-disabled={isDisabled}
        onPointerDown={start}
        onPointerMove={event => {
          if (!gesture.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
          if (!movingRef.current) {
            if (Math.abs(event.clientX - gesture.current.origin) < 2) return
            movingRef.current = true
            setMoving(true)
          }
          schedulePreview(readRatio(event))
        }}
        onPointerUp={finish}
        onLostPointerCapture={reset}
        onPointerCancel={reset}
        onKeyDown={event => {
          setKbdFocus(true)
          if (event.key === 'Escape') reset()
        }}
        onBlur={() => setKbdFocus(false)}
      >
        {!noEffort && (
          <input
            type="range"
            min={0}
            max={variants.length - 1}
            value={index}
            disabled={lockedFull}
            aria-disabled={isDisabled}
            aria-label="推理强度"
            aria-valuetext={variants[index]}
            onKeyUp={() => setKbdFocus(true)}
            onChange={event => {
              if (!isDisabled) onCommit(Number(event.target.value))
            }}
          />
        )}
        <div className="effort-lane" aria-hidden="true">
          <div className="effort-paint">
            {sky === 'night' ? <NightTrack /> : <DayTrack />}
          </div>
          <div className="effort-cover" />
        </div>
        {!noEffort && variants.map((label, i) => {
          const tickRatio = singleTier ? 1 : i / lastIndex
          return (
            <span
              key={label}
              className="effort-tick"
              aria-hidden="true"
              data-past={tickRatio < visualRatio - 0.02}
              data-current={i === index}
              style={{ left: offsetAlong(tickRatio) }}
            />
          )
        })}
        <div className="effort-knob-track" aria-hidden="true">
          <div className="effort-knob">
            {sky === 'night' ? <MoonSphere ratio={visualRatio} /> : null}
          </div>
        </div>
      </div>
    </div>
  )
}
