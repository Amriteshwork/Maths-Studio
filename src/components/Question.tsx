import { useState, type ReactNode } from 'react'
import { near, parseNum } from '../lib/math'
import { markSolved, useSolved } from '../lib/progress'

export type NumAnswer = { label?: ReactNode; value: number; tol?: number; unit?: string }

export type Check =
  | { kind: 'num'; answers: NumAnswer[]; anyOrder?: boolean }
  | { kind: 'mcq'; options: ReactNode[]; correct: number; why?: ReactNode[] }
  | { kind: 'custom'; fields: CustomField[] }
  | { kind: 'parts'; parts: Part[] }
  | { kind: 'self' }

/** One part of a multi-part question: choose an option, or type an answer. */
export type Part =
  | { type: 'choice'; label: ReactNode; options: ReactNode[]; correct: number; why?: string }
  | ({ type: 'text' } & CustomField)

export interface CustomField {
  label?: ReactNode
  placeholder?: string
  check: (s: string) => { ok: boolean; msg?: string }
}

export interface QuestionData {
  id: string
  text: ReactNode
  star?: boolean
  check: Check
  hints?: ReactNode[]
  steps: ReactNode[]
  visual?: ReactNode
  /** Don't save to progress (e.g. randomly generated practice). */
  noTrack?: boolean
}

export function Question({ q, num, onSolved }: { q: QuestionData; num?: ReactNode; onSolved?: (firstTry: boolean) => void }) {
  const solvedSet = useSolved()
  const [localSolved, setLocalSolved] = useState(false)
  const solved = q.noTrack ? localSolved : solvedSet.has(q.id)
  const [inputs, setInputs] = useState<string[]>(() =>
    q.check.kind === 'num' ? q.check.answers.map(() => '') : q.check.kind === 'custom' ? q.check.fields.map(() => '') : q.check.kind === 'parts' ? q.check.parts.map(() => '') : [''],
  )
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: ReactNode } | null>(null)
  const [hintCount, setHintCount] = useState(0)
  const [stepCount, setStepCount] = useState(0)
  const [tries, setTries] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)

  const hints = q.hints ?? []

  function good(msg: ReactNode = 'Correct! Well done. 🎉') {
    setFeedback({ ok: true, msg })
    if (!solved) onSolved?.(tries === 0)
    if (q.noTrack) setLocalSolved(true)
    else markSolved(q.id)
  }

  function bad(msg: ReactNode) {
    setTries((t) => t + 1)
    setFeedback({ ok: false, msg })
  }

  function check() {
    const c = q.check
    if (c.kind === 'num') {
      const vals = inputs.map(parseNum)
      if (vals.some((v) => isNaN(v))) {
        bad('Please type a number in every box (fractions like 3/4 are fine).')
        return
      }
      let right: boolean[]
      if (c.anyOrder) {
        const pool = c.answers.map((a) => a.value)
        right = vals.map((v) => {
          const i = pool.findIndex((p) => near(v, p, 1e-3))
          if (i >= 0) {
            pool.splice(i, 1)
            return true
          }
          return false
        })
      } else {
        right = c.answers.map((a, i) => near(vals[i], a.value, a.tol ?? 1e-3))
      }
      const nRight = right.filter(Boolean).length
      if (nRight === right.length) good()
      else if (right.length > 1 && nRight > 0)
        bad(`${nRight} of ${right.length} parts are right. Check the box${right.length - nRight > 1 ? 'es' : ''} marked ✗.`)
      else bad(tries === 0 && hints.length ? 'Not quite. Try a hint below, then try again.' : 'Not quite. Try again, or look at the solution steps.')
      setMarks(right)
    } else if (c.kind === 'custom') {
      const rs = c.fields.map((f, i) => f.check(inputs[i] ?? ''))
      setMarks(rs.map((r) => r.ok))
      if (rs.every((r) => r.ok)) good(rs.length === 1 && rs[0].msg ? rs[0].msg : undefined)
      else {
        const firstBad = rs.find((r) => !r.ok)!
        bad(firstBad.msg ?? 'Not quite. Try again.')
      }
    } else if (c.kind === 'parts') {
      if (inputs.some((v) => v.trim() === '')) {
        setFeedback({ ok: false, msg: 'Answer every part first, then press Check.' })
        return
      }
      const rs = c.parts.map((p, i) => (p.type === 'choice' ? { ok: inputs[i] === String(p.correct), msg: p.why } : p.check(inputs[i])))
      setMarks(rs.map((x) => x.ok))
      const wrong = rs.filter((x) => !x.ok)
      if (!wrong.length) good()
      else bad(`${rs.length - wrong.length} of ${rs.length} parts are right. ${wrong[0].msg ?? 'Look again at the part marked ✗.'}`)
    }
  }

  function setPart(i: number, v: string) {
    setInputs(inputs.map((old, k) => (k === i ? v : old)))
    setMarks(null)
  }

  const [marks, setMarks] = useState<boolean[] | null>(null)

  return (
    <div className={`question ${solved ? 'solved' : ''}`}>
      <div className="qhead">
        {num !== undefined && (
          <span className="qnum">
            {q.star && <span className="star">*</span>}
            {num}
          </span>
        )}
        <div className="qtext">{q.text}</div>
        {solved && <span className="pill good">Solved ✓</span>}
      </div>

      {q.visual && <div style={{ marginTop: 10 }}>{q.visual}</div>}

      {q.check.kind === 'num' && (
        <div className="answer-line">
          {q.check.answers.map((a, i) => (
            <span key={i} className="row" style={{ gap: 6 }}>
              {a.label && <span className="lbl">{a.label}</span>}
              <input
                className="textin"
                style={{ width: 120 }}
                value={inputs[i]}
                placeholder="answer"
                onChange={(e) => {
                  const next = [...inputs]
                  next[i] = e.target.value
                  setInputs(next)
                  setMarks(null)
                }}
                onKeyDown={(e) => e.key === 'Enter' && check()}
              />
              {a.unit && <span className="lbl">{a.unit}</span>}
              {marks && <span style={{ color: marks[i] ? 'var(--good)' : 'var(--bad)', fontWeight: 700 }}>{marks[i] ? '✓' : '✗'}</span>}
            </span>
          ))}
          <button className="btn primary" onClick={check}>
            Check
          </button>
        </div>
      )}

      {q.check.kind === 'custom' && (
        <div className="answer-line" style={{ flexDirection: q.check.fields.length > 1 ? 'column' : 'row', alignItems: q.check.fields.length > 1 ? 'flex-start' : 'center' }}>
          {q.check.fields.map((f, i) => (
            <span key={i} className="row" style={{ gap: 6 }}>
              {f.label && (
                <span className="lbl" style={q.check.kind === 'custom' && q.check.fields.length > 1 ? { minWidth: '12em' } : undefined}>
                  {f.label}
                </span>
              )}
              <input
                className="textin wide"
                value={inputs[i]}
                placeholder={f.placeholder ?? 'type your answer'}
                onChange={(e) => {
                  const next = [...inputs]
                  next[i] = e.target.value
                  setInputs(next)
                  setMarks(null)
                }}
                onKeyDown={(e) => e.key === 'Enter' && check()}
              />
              {marks && marks.length > 1 && <span style={{ color: marks[i] ? 'var(--good)' : 'var(--bad)', fontWeight: 700 }}>{marks[i] ? '✓' : '✗'}</span>}
            </span>
          ))}
          <button className="btn primary" onClick={check}>
            Check
          </button>
        </div>
      )}

      {q.check.kind === 'parts' && (
        <div className="parts">
          {q.check.parts.map((p, i) => (
            <div key={i} role="group">
              <div className="part-label">
                {p.label} {marks && <span style={{ color: marks[i] ? 'var(--good)' : 'var(--bad)' }}>{marks[i] ? '✓' : '✗'}</span>}
              </div>
              {p.type === 'choice' ? (
                <div className="row" style={{ gap: 8 }}>
                  {p.options.map((o, k) => (
                    <button key={k} className={`btn small option ${inputs[i] === String(k) ? 'on' : ''}`} aria-pressed={inputs[i] === String(k)} onClick={() => setPart(i, String(k))}>
                      <span>{o}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  className="textin wide"
                  value={inputs[i]}
                  placeholder={p.placeholder ?? 'type your answer'}
                  onChange={(e) => setPart(i, e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && check()}
                />
              )}
            </div>
          ))}
          <button className="btn primary" style={{ justifySelf: 'start' }} onClick={check}>
            Check
          </button>
        </div>
      )}

      {q.check.kind === 'mcq' && (
        <div className="mcq">
          {q.check.options.map((o, i) => {
            const c = q.check as Extract<Check, { kind: 'mcq' }>
            const cls = picked === null ? '' : i === c.correct && picked === i ? 'right' : picked === i ? 'wrong' : ''
            return (
              <button
                key={i}
                className={cls}
                onClick={() => {
                  setPicked(i)
                  if (i === c.correct) good(c.why?.[i] ?? undefined)
                  else bad(c.why?.[i] ?? 'Not this one. Think again!')
                }}
              >
                {String.fromCharCode(65 + i)}. {o}
              </button>
            )
          })}
        </div>
      )}

      {feedback && <div className={`feedback ${feedback.ok ? 'ok' : 'no'} fadein`}>{feedback.msg}</div>}

      {hints.slice(0, hintCount).map((h, i) => (
        <div key={i} className="hint fadein">
          <b>Hint {i + 1}:</b> {h}
        </div>
      ))}

      {stepCount > 0 && (
        <div className="solution">
          <b>Solution, step by step</b>
          <ol>
            {q.steps.slice(0, stepCount).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="row" style={{ marginTop: 12 }}>
        {hintCount < hints.length && (
          <button className="btn small" onClick={() => setHintCount(hintCount + 1)}>
            💡 {hintCount === 0 ? 'Hint' : 'Another hint'}
          </button>
        )}
        {stepCount < q.steps.length && (
          <button className="btn small" onClick={() => setStepCount(stepCount + 1)}>
            🪜 {stepCount === 0 ? 'Show first step' : 'Next step'}
          </button>
        )}
        {stepCount < q.steps.length && (
          <button className="btn small ghost" onClick={() => setStepCount(q.steps.length)}>
            Show full solution
          </button>
        )}
        {q.check.kind === 'self' && !solved && stepCount === q.steps.length && (
          <button className="btn small" onClick={() => (q.noTrack ? setLocalSolved(true) : markSolved(q.id))}>
            ✓ I understood this
          </button>
        )}
      </div>
    </div>
  )
}

export function QuestionList({ qs, prefix = '', from = 1 }: { qs: QuestionData[]; prefix?: string; from?: number }) {
  return (
    <div>
      {qs.map((q, i) => (
        <Question key={q.id} q={q} num={`${prefix}${i + from}.`} />
      ))}
    </div>
  )
}
