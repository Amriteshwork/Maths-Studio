import { Callout } from '../../components/ui'
import { M } from '../../components/Tex'
import { Table } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Weighted mean">
        <M block tex="\bar{x} = \frac{w_1x_1 + w_2x_2 + \ldots + w_nx_n}{w_1 + w_2 + \ldots + w_n}" />
        The weight <M>w</M> says how much each value <M>x</M> counts.
      </Callout>
      <h2>What are the values and the weights?</h2>
      <Table
        head={['Situation', 'Values', 'Weights']}
        rows={[
          ['Combining groups', 'average of each group', 'size of each group'],
          ['Mixtures', 'concentrations', 'volumes or weights in kg'],
          ['Final marks', 'percentage in each test', 'numbers in the given ratio'],
          ['Ratings', 'rating of each aspect', 'importance that we choose'],
          ['Mean depth of a pool', 'depth of each section', 'length of each section'],
        ]}
      />
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Facts to remember</h3>
          <ul style={{ margin: 0 }}>
            <li>Average × count = total.</li>
            <li>Equal weights give the simple average.</li>
            <li>The result lies between the smallest and the largest value, and closer to those with more weight.</li>
            <li>Multiplying all the weights by the same number changes nothing.</li>
          </ul>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Adding or removing a value</h3>
          <p style={{ margin: 0 }}>Change the average back to a total. Add or subtract the value. Divide by the new count.</p>
        </div>
      </div>
      <h2>Which chart?</h2>
      <Table
        head={['Chart', 'Best for', 'Does not show well']}
        rows={[
          ['Cluster bars', 'comparing single parts', 'totals'],
          ['Stacked bars', 'comparing totals, with their parts', 'small differences between parts'],
          ['100% stacked bars', 'comparing shares', 'amounts and totals (not shown at all)'],
        ]}
      />
      <p>From a stacked bar chart you can make a 100% stacked bar chart. You cannot go back without knowing the totals.</p>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
