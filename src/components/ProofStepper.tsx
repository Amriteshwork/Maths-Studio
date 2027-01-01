import { useState, type ReactNode } from 'react'
import { Rich } from './Rich'
import { StepStrip, Widget } from './ui'

/** A proof shown one step at a time. `fig` draws the figure for the current step. */
export function ProofStepper({ title, steps, fig }: { title: string; steps: { name: string; text: string }[]; fig: (stage: number) => ReactNode }) {
  const [k, setK] = useState(0)
  return (
    <Widget title={title} tag="Proof">
      <StepStrip steps={steps.map((x) => x.name)} current={k} />
      {fig(k)}
      <p key={k} className="fadein" style={{ minHeight: '3.2em' }}>
        <Rich>{steps[k].text}</Rich>
      </p>
      <div className="row">
        <button className="btn" disabled={k === 0} onClick={() => setK(k - 1)}>
          ← Back
        </button>
        <button className="btn primary" disabled={k === steps.length - 1} onClick={() => setK(k + 1)}>
          Next step →
        </button>
      </div>
    </Widget>
  )
}

