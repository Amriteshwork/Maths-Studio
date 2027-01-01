import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { draws } from '../../lib/chance'
import { ChanceScale, Tree } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Probability">It measures how likely an event is, with a number from 0 to 1: <M tex="0 \le P(E) \le 1" />.</Callout>
      <ChanceScale />
      <h2>Two ways to find it</h2>
      <Table
        head={['experimental', 'theoretical']}
        rows={[
          [<M key="a" tex="\dfrac{\text{times the event occurred}}{\text{number of trials}}" />, <M key="b" tex="\dfrac{\text{favourable outcomes}}{\text{possible outcomes}}" />],
          ['needs data', 'needs equally likely outcomes'],
        ]}
      />
      <div className="grid2">
        <Callout kind="key" title="Words">
          <ul style={{ margin: 0 }}>
            <li><b>Random</b>: you know what can happen, but not what will happen.</li>
            <li><b>Sample space S</b>: the list of all outcomes. Its size is n(S).</li>
            <li><b>Event</b>: a part of S</li>
            <li><b>Sample</b>: the part of a population that we ask</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Good to know">
          <ul style={{ margin: 0 }}>
            <li><b>Opposite:</b> P(not E) = 1 − P(E)</li>
            <li><b>Law of Large Numbers:</b> with more trials, the relative frequency usually comes closer to the probability.</li>
            <li><b>Gambler’s Fallacy:</b> coins and dice have no memory.</li>
            <li><b>Sample:</b> large and representative</li>
          </ul>
        </Callout>
      </div>
      <h2>Trees</h2>
      <p>4 red and 5 blue balls, two draws, nothing is put back. Multiply along a path. Add the paths that fit.</p>
      <Tree tree={draws({ red: 4, blue: 5 }, 2, false)} heads={['first', 'second']} on={(n) => n[0] !== n[1]} />
      <p>P(different colours) = 5/18 + 5/18 = 5/9</p>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
