import { Callout } from '../../components/ui'
import { M } from '../../components/Tex'
import { Table } from './figures'
import { Plot } from './Plot'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <div className="grid2">
        <Callout kind="key" title="One equation">
          <ul style={{ margin: 0 }}>
            <li>Standard form: <M>ax + by + c = 0</M>, with <M>a</M> and <M>b</M> not both 0.</li>
            <li>It has infinitely many solutions <M>(x, y)</M>.</li>
            <li>The solutions are exactly the points of a straight line.</li>
            <li>The line passes through the origin if and only if <M>c = 0</M>.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Slope">
          <ul style={{ margin: 0 }}>
            <li><M tex="\text{slope} = \frac{y_2 - y_1}{x_2 - x_1}" /></li>
            <li>In <M>y = mx + d</M>, <M>m</M> is the slope, and the line cuts the y-axis at <M>(0, d)</M>.</li>
            <li>Horizontal line: slope 0. Vertical line: undefined.</li>
            <li>Different lines with equal slopes are parallel.</li>
          </ul>
        </Callout>
      </div>
      <h2>Solving a pair of equations</h2>
      <Table
        head={['Method', 'What to do', 'Good when']}
        rows={[
          ['Substitution', 'solve one equation for a variable, and put it into the other', 'a coefficient is 1 or −1'],
          ['Elimination', 'make two coefficients equal in size, then add or subtract', 'all coefficients are larger'],
          ['Graph', 'draw both lines, and read the crossing point', 'you want to see the number of solutions'],
        ]}
      />
      <h2>How many solutions?</h2>
      <div className="grid2">
        <div>
          <M tex="\frac{a_1}{a_2} \neq \frac{b_1}{b_2}" />: the lines cross, <b>one</b> solution
          <Plot eqs={[[1, 1, 4], [1, -1, 0]]} dashSecond={false} legend={false} pts={[{ x: 2, y: 2 }]} box={[-2, 6, -2, 6]} w={320} h={240} />
        </div>
        <div>
          <M tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}" />: parallel, <b>no</b> solution
          <Plot eqs={[[1, 1, 2], [1, 1, 5]]} dashSecond={false} legend={false} box={[-2, 6, -2, 6]} w={320} h={240} />
        </div>
      </div>
      <p>
        <M tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}" />: the lines coincide, <b>infinitely many</b> solutions. If one of the numbers is 0, compare <M tex="a_1b_2" /> with <M tex="a_2b_1" /> instead.
      </p>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
