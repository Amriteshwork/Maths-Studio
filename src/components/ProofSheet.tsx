import { Rich } from './Rich'
import type { Proof } from './WorkedSolutions'

/** Given, To prove, Construction, and a table of statements with reasons. */
export function ProofSheet({ proof }: { proof: Proof }) {
  return (
    <div className="proof-sheet">
      <div className="proof-title">Full proof, as you would write it</div>
      <p>
        <b>Given:</b> <Rich>{proof.given}</Rich>
      </p>
      <p>
        <b>To prove:</b> <Rich>{proof.prove}</Rich>
      </p>
      {proof.construction && (
        <p>
          <b>Construction:</b> <Rich>{proof.construction}</Rich>
        </p>
      )}
      <ol>
        {proof.rows.map(([s, why], i) => (
          <li key={i}>
            <span>
              <Rich>{s}</Rich>
            </span>
            <span className="reason">
              <Rich>{why}</Rich>
            </span>
          </li>
        ))}
      </ol>
      <p className="proof-end">Hence proved. ∎</p>
    </div>
  )
}
