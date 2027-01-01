import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { Plot } from './Plot'
import { ex133 } from './questions'
import { SlopeLab } from './Widgets'

export default function S3Slope() {
  return (
    <article>
      <span className="pill">Section 13.3</span>
      <h1>Slope of a line</h1>
      <p className="lead">How steep is a road, a ramp or a line? One number tells you.</p>
      <Objectives items={['find the slope from two points', 'explain why it does not matter which two points we choose', 'read slope and y-intercept from y = mx + d', 'recognise zero and undefined slope']} />

      <Callout kind="first" title="From first principles: measuring steepness">
        Walk along a hill from left to right. The <b>run</b> is how far you move sideways. The <b>rise</b> is how far you move up. If you rise 3 m for every 2 m of run, the slope is <M tex="\frac{3}{2}" />. Going down counts as a negative rise.
      </Callout>
      <Callout kind="key" title="Slope">
        For two points <M tex="(x_1, y_1)" /> and <M tex="(x_2, y_2)" /> of a line:
        <M block tex="\text{slope} = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}" />
      </Callout>
      <SlopeLab />
      <Callout kind="warn">
        Keep the same order above and below. If you start with B above, start with B below: <M tex="\frac{y_2 - y_1}{x_2 - x_1}" />, never <M tex="\frac{y_2 - y_1}{x_1 - x_2}" />.
      </Callout>

      <h2>Slope-intercept form</h2>
      <p>
        If we solve an equation for <M>y</M>, we get <M>y = mx + d</M>. Here <M>m</M> is the slope, and the line cuts the y-axis at <M>(0, d)</M>.
      </p>
      <Callout kind="think" title="Why is m the slope?">
        Take two points on <M>y = mx + d</M>, and work out rise ÷ run.
        <Reveal>
          <M block tex="\frac{(mx_2 + d) - (mx_1 + d)}{x_2 - x_1} = \frac{m(x_2 - x_1)}{x_2 - x_1} = m" />
          The result is <M>m</M> for any two points. This also proves that the slope is the same everywhere on the line.
        </Reveal>
      </Callout>
      <p>
        From the standard form: <M>5x + y = 3</M> gives <M>y = -5x + 3</M>. So the slope is −5: for each step to the right, the line goes down by 5. It cuts the y-axis at <M>(0, 3)</M>.
      </p>

      <h2>Two special cases</h2>
      <div className="grid2">
        <div>
          <b>Slope 0:</b> a horizontal line, such as <M>y = 5</M>. The rise is always 0.
          <Plot eqs={[[0, 1, 5]]} legend={false} box={[-4, 4, -1, 7]} step={1} h={320} />
        </div>
        <div>
          <b>Undefined slope:</b> a vertical line, such as <M>x = 2</M>. The run is 0, and we cannot divide by 0.
          <Plot eqs={[[1, 0, 2]]} legend={false} box={[-4, 4, -1, 7]} step={1} h={320} />
        </div>
      </div>
      <Callout kind="life">
        A wheelchair ramp should rise only 1 cm for every 12 cm of length: a slope of <M tex="\frac{1}{12}" />. A road sign with “10%” means a slope of <M tex="\frac{10}{100}" />.
      </Callout>
      <Callout kind="teacher">
        Measure the school staircase: rise and run of one step. Compare it with the 1 : 12 rule, and let students work out how long a ramp beside the stairs would have to be. Most are surprised.
      </Callout>

      <h2>Exercise Set 13.3</h2>
      <QuestionList qs={ex133} />
    </article>
  )
}
