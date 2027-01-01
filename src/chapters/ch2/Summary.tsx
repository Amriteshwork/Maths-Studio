import { Callout } from '../../components/ui'
import { M } from '../../components/Tex'
import { Graph } from '../../components/Graph'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary: one page to remember</h1>

      <div className="grid2">
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Algebraic expressions</h3>
          <p>
            Combine numbers, variables and operations. In <M>2x^2 + 5xy - 3y^2</M>, the terms are <M>2x^2</M>, <M>5xy</M> and <M>-3y^2</M>; the coefficients
            are 2, 5 and −3.
          </p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Polynomials and degree</h3>
          <p>
            A univariate polynomial uses one variable. Its <b>degree</b> is the highest power: <M>x^2 + 5x + 3</M> has degree 2; <M>3y^3 - 4y^2 + 5</M> has
            degree 3.
          </p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Linear polynomial</h3>
          <p>
            Degree 1: <M>2x + 3</M>, <M>5 - 4y</M>. Setting it equal to a number gives a <b>linear equation</b>, solved by doing the same to both sides.
          </p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Linear pattern</h3>
          <p>
            A sequence with a <b>constant difference</b> between consecutive terms: 1, 3, 5, 7, … The <M>n</M>th term is linear in <M>n</M>:{' '}
            <M>2n - 1</M>.
          </p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Growth and decay</h3>
          <p>
            <b>Linear growth</b>: increases by a fixed amount over equal intervals (positive slope). <b>Linear decay</b>: decreases by a fixed amount (negative
            slope).
          </p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Linear relationship</h3>
          <p>
            <M>y = ax + b</M> is a straight line. <b>a</b> = slope (change per step), <b>b</b> = y-intercept (where it cuts the y-axis, at (0, b)). If{' '}
            <M>b = 0</M> the line passes through the origin.
          </p>
        </div>
      </div>

      <h2>The whole chapter in one picture</h2>
      <div className="grid2">
        <Graph
          xMin={-5}
          xMax={5}
          yMin={-5}
          yMax={7}
          width={440}
          height={440}
          xStep={1}
          yStep={1}
          lines={[
            { a: 2, b: 1, color: '#16a34a', label: 'y = 2x + 1' },
            { a: 2, b: -2, color: '#16a34a', dashed: true, label: 'y = 2x − 2' },
            { a: -1, b: 3, color: '#dc2626', label: 'y = −x + 3' },
            { a: 0.5, b: 0, color: '#4f46e5', label: 'y = x/2' },
          ]}
          points={[
            { x: 0, y: 1, color: '#16a34a', label: '(0, 1)' },
            { x: 0, y: 3, color: '#dc2626', label: '(0, 3)' },
          ]}
        />
        <div>
          <ul>
            <li>
              <b style={{ color: '#16a34a' }}>Green lines</b>: slope 2 → growth. Same slope → <b>parallel</b>.
            </li>
            <li>
              <b style={{ color: '#dc2626' }}>Red line</b>: slope −1 → decay. It cuts the y-axis at 3.
            </li>
            <li>
              <b style={{ color: '#4f46e5' }}>Blue line</b>: b = 0, so it passes through the origin; slope ½ &lt; 1, so it is less steep than y = x.
            </li>
          </ul>
        </div>
      </div>

      <Callout kind="key" title="Five questions to ask about any linear situation">
        <ol style={{ margin: 0 }}>
          <li>What changes by the same amount each time? That's a (the slope).</li>
          <li>What is the value at the start (x = 0)? That's b (the y-intercept).</li>
          <li>
            Write <M>y = ax + b</M>.
          </li>
          <li>Going up or down? Growth (a &gt; 0) or decay (a &lt; 0).</li>
          <li>To answer "when will it reach …?", set the expression equal to that value and solve.</li>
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
