import type { ReactNode } from 'react'

type CalloutKind = 'key' | 'think' | 'life' | 'warn' | 'first' | 'teacher'

const ICONS: Record<CalloutKind, string> = {
  key: '🔑',
  think: '💭',
  life: '🌍',
  warn: '⚠️',
  first: '🧱',
  teacher: '🧑‍🏫',
}

const DEFAULT_TITLES: Record<CalloutKind, string> = {
  key: 'Key idea',
  think: 'Think and Reflect',
  life: 'In real life',
  warn: 'Common mistake',
  first: 'From first principles',
  teacher: 'Teacher note',
}

export function Callout({ kind, title, children }: { kind: CalloutKind; title?: string; children: ReactNode }) {
  return (
    <div className={`callout ${kind}`}>
      <div className="title">
        <span aria-hidden>{ICONS[kind]}</span> {title ?? DEFAULT_TITLES[kind]}
      </div>
      {children}
    </div>
  )
}

export function Widget({ title, tag = 'Try it', children }: { title: string; tag?: string; children: ReactNode }) {
  return (
    <section className="widget">
      <div className="widget-head">
        <span className="tag">{tag}</span>
        <h3>{title}</h3>
      </div>
      <div className="widget-body">{children}</div>
    </section>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  display,
}: {
  label: ReactNode
  value: number
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
  display?: ReactNode
}) {
  return (
    <div className="slider">
      <label>{label}</label>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <span className="val">{display ?? value}</span>
    </div>
  )
}

/** Show a "Think and Reflect" prompt with a hidden answer the teacher can reveal. */
export function Reveal({ label = 'Show answer', children }: { label?: string; children: ReactNode }) {
  return (
    <details className="fadein" style={{ marginTop: 8 }}>
      <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--brand)' }}>{label}</summary>
      <div style={{ marginTop: 8 }}>{children}</div>
    </details>
  )
}

export function Objectives({ items }: { items: ReactNode[] }) {
  return (
    <div className="objectives">
      <b>By the end of this lesson you will be able to:</b>
      {items.map((it, i) => (
        <div key={i}>✅ {it}</div>
      ))}
    </div>
  )
}

/** A numbered "step strip" to show progress through an animation. */
export function StepStrip({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="steps-strip">
      {steps.map((s, i) => (
        <span key={i} className={i === current ? 'cur' : i < current ? 'past' : ''}>
          {i + 1}. {s}
        </span>
      ))}
    </div>
  )
}
