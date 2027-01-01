import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProofSheet } from './ProofSheet'
import { Rich } from './Rich'

export interface Step {
  /** What we do. Supports $tex$ and **bold**. */
  t: string
  /** Why we are allowed to do it, or how to think about it. */
  why?: string
  fig?: ReactNode
}

/** A proof written the way it should look in a notebook. */
export interface Proof {
  given: string
  prove: string
  construction?: string
  /** [statement, reason] */
  rows: [string, string][]
}

export interface Solution {
  id: string
  label: string
  star?: boolean
  /** The question; each entry is its own line. */
  q: string[]
  /** A table or chart that belongs to the question. */
  fig?: ReactNode
  idea: string
  steps: Step[]
  answer: string
  check?: string
  /** Full written proofs, one for each part that asks for a proof. */
  proofs?: Proof[]
}

export interface SolutionSet {
  slug: string
  tab: string
  title: string
  page: string
  items: Solution[]
}

function SolutionCard({ sol, stepwise }: { sol: Solution; stepwise: boolean }) {
  const [shown, setShown] = useState(stepwise ? 0 : sol.steps.length)
  const finished = shown >= sol.steps.length
  return (
    <section className="question">
      <h3 className="worked-label">
        {sol.star && <span className="star">*</span>}
        {sol.label}
      </h3>
      {sol.q.map((line, i) => (
        <p key={i} className="worked-q">
          <Rich>{line}</Rich>
        </p>
      ))}

      {sol.fig}

      <div className="hint">
        <b>Idea:</b> <Rich>{sol.idea}</Rich>
      </div>

      {shown > 0 && (
        <div className="solution">
          <b>Solution</b>
          <ol>
            {sol.steps.slice(0, shown).map((st, i) => (
              <li key={i}>
                <Rich>{st.t}</Rich>
                {st.why && (
                  <div className="small muted">
                    <b>Why?</b> <Rich>{st.why}</Rich>
                  </div>
                )}
                {st.fig}
              </li>
            ))}
          </ol>
        </div>
      )}

      {finished && sol.proofs?.map((p, i) => <ProofSheet key={i} proof={p} />)}
      {finished ? (
        <div className="worked-answer">
          <b>Answer:</b> <Rich>{sol.answer}</Rich>
          {sol.check && (
            <div className="small">
              <b>Check:</b> <Rich>{sol.check}</Rich>
            </div>
          )}
        </div>
      ) : (
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn small" onClick={() => setShown(shown + 1)}>
            {shown === 0 ? 'Show first step' : 'Next step'}
          </button>
          <button className="btn small ghost" onClick={() => setShown(sol.steps.length)}>
            Show full solution
          </button>
        </div>
      )}
    </section>
  )
}

export function WorkedSolutions({ sets }: { sets: SolutionSet[] }) {
  const [params, setParams] = useSearchParams()
  const [stepwise, setStepwise] = useState(false)
  const set = sets.find((x) => x.slug === params.get('set')) ?? sets[0]

  return (
    <article>
      <span className="pill">Solutions</span>
      <h1>All textbook problems, solved</h1>
      <p className="lead">Every problem in the chapter, worked out step by step with the reason for each step. Try a problem yourself first, then compare.</p>

      <div className="row no-print" role="group" aria-label="Choose a set of problems">
        {sets.map((x) => (
          <button key={x.slug} className={`btn small ${x === set ? 'on' : ''}`} aria-pressed={x === set} onClick={() => setParams({ set: x.slug }, { replace: true })}>
            {x.tab}
          </button>
        ))}
      </div>

      <h2 style={{ marginBottom: 0 }}>{set.title}</h2>
      <p className="muted small" style={{ marginTop: 4 }}>
        Textbook {set.page} · {set.items.length} {set.items.length === 1 ? 'solution' : 'solutions'}
      </p>
      <label className="row small no-print" style={{ cursor: 'pointer', width: 'fit-content' }}>
        <input type="checkbox" checked={stepwise} onChange={(e) => setStepwise(e.target.checked)} />
        Reveal one step at a time (for teaching in class)
      </label>

      {set.items.map((sol) => (
        <SolutionCard key={`${sol.id}-${stepwise}`} sol={sol} stepwise={stepwise} />
      ))}
    </article>
  )
}
