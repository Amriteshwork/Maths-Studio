import type { Check, QuestionData } from './Question'
import { Rich } from './Rich'
import { ProofSheet } from './ProofSheet'
import type { Solution } from './WorkedSolutions'

/** Build an interactive question from its worked solution, so the two always agree. */
export function questionFrom(sol: Solution, id: string, check: Check, hints: string[] = [], extra: Partial<QuestionData> = {}): QuestionData {
  return {
    id,
    star: sol.star,
    text: sol.q.map((l, i) => (
      <div key={i}>
        <Rich>{l}</Rich>
      </div>
    )),
    visual: sol.fig,
    check,
    hints,
    steps: [
      ...sol.steps.map((st, i) => (
        <div key={i}>
          <Rich>{st.t}</Rich>
          {st.why && (
            <div className="small muted">
              <b>Why?</b> <Rich>{st.why}</Rich>
            </div>
          )}
          {st.fig}
        </div>
      )),
      ...(sol.proofs ?? []).map((p, i) => <ProofSheet key={`proof-${i}`} proof={p} />),
      <div key="answer">
        <b>Answer:</b> <Rich>{sol.answer}</Rich>
      </div>,
    ],
    ...extra,
  }
}
