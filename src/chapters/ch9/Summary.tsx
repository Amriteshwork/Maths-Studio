import { Callout } from '../../components/ui'

const CARDS: [string, string][] = [
  ['Proposition', 'A statement that is true or false. Many have the form “if X then Y”, also written “X implies Y” or “Y when X”.'],
  ['Converse', 'The converse of “if X then Y” is “if Y then X”. Swap the two parts.'],
  ['Counterexample', 'A case where the “if” part is true and the “then” part is false. One counterexample shows that a statement is false.'],
  ['Proof', 'To show that a statement is true, give a reason that covers every case. Examples alone are not enough.'],
]

const TABLE: [string, string, string][] = [
  ['True', 'True', 'If two sides of a triangle are equal, then the angles opposite them are equal.'],
  ['True', 'False', 'If a number is a multiple of 6, then it is a multiple of 3. (9 breaks the converse.)'],
  ['False', 'True', 'If two triangles have the same area, then they are congruent.'],
  ['False', 'False', 'If a number is prime, then it is odd. (2 breaks it; 9 breaks the converse.)'],
]

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary: one page to remember</h1>
      <div className="grid2">
        {CARDS.map(([t, d]) => (
          <div key={t} className="card" style={{ margin: 0 }}>
            <h3 style={{ marginTop: 0 }}>{t}</h3>
            <p style={{ marginBottom: 0 }}>{d}</p>
          </div>
        ))}
      </div>

      <h2>A statement and its converse: all four cases happen</h2>
      <table className="data">
        <thead>
          <tr>
            <th>Statement</th>
            <th>Converse</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map(([p, c, e]) => (
            <tr key={e}>
              <td>{p}</td>
              <td>{c}</td>
              <td style={{ whiteSpace: 'normal', textAlign: 'left' }}>{e}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Results from this chapter</h2>
      <ul>
        <li>If two angles of a triangle are equal, then the sides opposite them are equal.</li>
        <li>A number has an odd number of factors if it is a perfect square, and only perfect squares do.</li>
        <li>If the sides of a triangle satisfy a² + b² = c², then the triangle is right-angled.</li>
      </ul>

      <Callout kind="key" title="Questions to ask about any “if-then” statement">
        <ol style={{ margin: 0 }}>
          <li>What is the “if” part? What is the “then” part?</li>
          <li>Can I find a case where the “if” part is true but the “then” part is false?</li>
          <li>If not, what reason covers every case?</li>
          <li>What is the converse? Ask questions 2 and 3 again for it.</li>
        </ol>
      </Callout>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
