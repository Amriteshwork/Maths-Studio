import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { FamilyStack, PowerChart } from './figures'
import { ex105 } from './questions'
import { Blooms, MyDay, TimeUse } from './Widgets'

export default function S5Percent() {
  return (
    <article>
      <span className="pill">Section 10.2.2</span>
      <h1>100% stacked bar charts</h1>
      <p className="lead">When shares matter more than amounts, make every bar the same length.</p>
      <Objectives items={['change a stacked bar chart into a 100% stacked bar chart', 'compare shares between groups', 'decide what can, and what cannot, be inferred from a chart']} />

      <h2>An alternative to the pie chart</h2>
      <p>Which family spends the smallest share of its money on healthcare? The stacked bar chart does not show this easily, because the totals are different. So we stretch or shrink every bar to the same length, 100%.</p>
      <FamilyStack percent />
      <p>
        Family B has the smallest share: <M tex="\frac{1210}{7286} \times 100 \approx 16.6" /> percent. A pie chart shows the same shares as angles, but lengths are easier to compare than angles.
      </p>

      <h2>Example 7: powering up</h2>
      <p>This is the daily use of electricity in a house in 2005 and in 2025.</p>
      <PowerChart />
      <Callout kind="first" title="From first principles: making the 100% chart">
        <ol style={{ margin: 0 }}>
          <li>Add the parts of one bar: in 2005, 360 + 300 + 120 + 220 = 1000.</li>
          <li>Divide each part by that total: lighting is 360 ÷ 1000.</li>
          <li>Multiply by 100: lighting is 36%.</li>
          <li>Check that the percentages of the bar add up to 100.</li>
        </ol>
      </Callout>
      <PowerChart percent />
      <Callout kind="think">
        What do you observe? Compare the two charts.
        <Reveal>The total doubled, which only the first chart shows. The share of lighting fell from 36% to 11%. The share of “other appliances” rose only a little, but the amount more than doubled.</Reveal>
      </Callout>

      <h2>Example 8: what can we infer?</h2>
      <p>Two gardens have flowers in three seasons. In Fatima’s garden the shares are 50%, 30% and 20%. In Naveen’s garden they are 40%, 25% and 35%. Which of the statements below can you be sure of?</p>
      <Blooms />
      <Callout kind="key" title="What a 100% stacked bar chart can tell you">
        <ul style={{ margin: 0 }}>
          <li><b>Inside one bar</b>, a larger share also means a larger amount.</li>
          <li><b>Between two bars</b>, you can compare shares but not amounts.</li>
          <li>It never tells you the totals.</li>
          <li>You can make a 100% chart from a stacked chart. You cannot go back without the totals.</li>
        </ul>
      </Callout>

      <h2>Example 9: a typical day</h2>
      <TimeUse />
      <p>
        The average Indian spends only 5% of the day learning. Is that true for you? An average of very different people can hide what is really happening. Splitting the data by age shows much more.
      </p>
      <Callout kind="think">
        Do adults spend about the same time on paid and unpaid work?
        <Reveal>On average, yes: 14% and 15% of the day. But one adult may do mostly paid work and another mostly unpaid work at home. The average hides this.</Reveal>
      </Callout>
      <p>
        Is this chart a stacked bar chart or a 100% stacked bar chart? <b>It is both.</b> Every bar has the same total, 24 hours.
      </p>
      <MyDay />
      <Callout kind="teacher">
        For every chart, play “Can we be sure?”: students show thumbs up, down or sideways for a statement, and then defend it. In the flower widget, ask for slider positions that make statement (ii) false.
      </Callout>

      <h2>Exercise Set 10.5</h2>
      <QuestionList qs={ex105} />
    </article>
  )
}
