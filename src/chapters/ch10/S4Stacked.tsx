import { Callout, Objectives, Reveal } from '../../components/ui'
import { Question, QuestionList } from '../../components/Question'
import { Table } from './figures'
import { CATEGORIES, FAMILIES, SPEND } from './data'
import { ex104 } from './questions'
import { ChartSwitch } from './Widgets'

export default function S4Stacked() {
  return (
    <article>
      <span className="pill">Section 10.2.1</span>
      <h1>Stacked bar charts</h1>
      <p className="lead">The same numbers can be drawn in different ways. Each chart makes some questions easy and others hard.</p>
      <Objectives items={['read a cluster chart and a stacked bar chart', 'choose the chart that fits the question', 'draw a stacked bar chart from a table']} />

      <h2>Spending of three families</h2>
      <Table head={['₹', ...CATEGORIES]} rows={FAMILIES.map((f, i) => [f, ...SPEND[i]])} />
      <p className="muted small">The textbook calls these amounts weekly in the text and monthly on the chart. This does not change any answer.</p>
      <ChartSwitch />

      <Callout kind="first" title="From first principles: how is a stacked bar built?">
        <p>Take the columns of one cluster and join them end to end, like train coaches.</p>
        <ul style={{ margin: 0 }}>
          <li>The <b>length of one coach</b> is one part, such as food.</li>
          <li>The <b>length of the whole train</b> is the total.</li>
          <li>Keep the same order and the same colours in every bar.</li>
        </ul>
      </Callout>
      <Callout kind="warn" title="Reading a part that does not start at 0">
        Only the first part starts at 0. For any other part, subtract: <b>value = end − start</b>. If a part runs from 1940 to 3640, its value is 1700, not 3640.
      </Callout>
      <Callout kind="key" title="Which chart?">
        <ul style={{ margin: 0 }}>
          <li>To compare <b>single parts</b>: a cluster chart. Put side by side what you want to compare.</li>
          <li>To compare <b>totals</b> and still see the parts: a stacked bar chart.</li>
        </ul>
      </Callout>
      <Callout kind="think">
        Did Family A spend more on food or on healthcare? Why is this hard to see in the stacked chart?
        <Reveal>On healthcare (₹1770, against ₹1700). The two parts start at different places, so the eye cannot compare such similar lengths.</Reveal>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch10-qc-4',
          text: 'In a stacked bar, “Food” starts at 950 and ends at 2650. How much was spent on food?',
          check: { kind: 'num', answers: [{ label: '₹', value: 1700 }] },
          hints: ['Value = end − start.'],
          steps: ['2650 − 950 = 1700'],
        }}
      />
      <Callout kind="teacher">
        Build a stacked bar with coloured paper strips: one strip per category, cut to scale. Students first lay them side by side (cluster), then end to end (stacked).
      </Callout>

      <h2>Exercise Set 10.4</h2>
      <QuestionList qs={ex104} />
    </article>
  )
}
