import { useState } from 'react'
import { Callout, Objectives, Reveal, Widget } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { ex24 } from './questions'
import { GrowthLab, JourneyCost, WaterTank } from './widgets/S4Widgets'

const CARDS: { text: string; kind: 'growth' | 'decay' | 'neither'; why: string }[] = [
  { text: 'A plant grows 2 cm every week.', kind: 'growth', why: 'Same increase (+2 cm) every week.' },
  { text: 'A candle gets 1 cm shorter every hour.', kind: 'decay', why: 'Same decrease (−1 cm) every hour.' },
  { text: 'You save ₹50 every month in a piggy bank.', kind: 'growth', why: 'Same increase (+₹50) every month.' },
  { text: 'A phone loses ₹800 of value every year.', kind: 'decay', why: 'Same decrease (−₹800) every year.' },
  { text: 'Bacteria double every hour.', kind: 'neither', why: 'Doubling adds MORE each time (1, 2, 4, 8…). The change is not constant, so it is not linear.' },
  { text: 'A recharge balance drops ₹15 per day.', kind: 'decay', why: 'Same decrease (−₹15) every day.' },
]

function Sorter() {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  return (
    <Widget title="Sort it: linear growth, linear decay, or neither?" tag="Game">
      <div style={{ display: 'grid', gap: 10 }}>
        {CARDS.map((c, i) => {
          const a = answers[i]
          return (
            <div key={i} className="card" style={{ margin: 0, padding: '12px 16px' }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span>{c.text}</span>
                <span className="row" style={{ gap: 6 }}>
                  {(['growth', 'decay', 'neither'] as const).map((k) => (
                    <button
                      key={k}
                      className={`btn small ${a === k ? (k === c.kind ? 'on' : '') : ''}`}
                      style={a === k && k !== c.kind ? { borderColor: 'var(--bad)', color: 'var(--bad)' } : undefined}
                      onClick={() => setAnswers({ ...answers, [i]: k })}
                    >
                      {k === 'growth' ? '📈 growth' : k === 'decay' ? '📉 decay' : '🤔 neither'}
                    </button>
                  ))}
                </span>
              </div>
              {a && (
                <div className={`small fadein ${a === c.kind ? 'c3' : 'c2'}`} style={{ marginTop: 6, fontWeight: 600 }}>
                  {a === c.kind ? '✓ ' : '✗ Not quite. '}
                  {c.why}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Widget>
  )
}

export default function S4GrowthDecay() {
  return (
    <article>
      <span className="pill">Section 2.4</span>
      <h1>Linear growth and linear decay</h1>
      <p className="lead">Linear expressions are perfect for describing things that go up, or go down, by the same amount in equal time steps.</p>
      <Objectives
        items={[
          'tell linear growth from linear decay',
          'write a formula like C(d) = 100 + 60d from a description',
          'make a table of values and read off answers',
        ]}
      />

      <Callout kind="first" title="From first principles: what does C(d) mean?">
        <M>C(d)</M> is read "C of d". It means "the cost <M>C</M> depends on the distance <M>d</M>". It is the input–output machine again: put in a distance,
        get out a cost. <M>C(3)</M> means "the cost when <M>d = 3</M>": <M>C(3) = 100 + 60 \times 3 = 280</M>.
      </Callout>

      <h2>Example 9: Linear growth</h2>
      <p>
        The cost of a journey is <M>C(d) = 100 + 60d</M> rupees for <M>d</M> km. Press Drive and watch the table and graph fill in.
      </p>
      <JourneyCost />
      <Callout kind="think">
        What is the cost for travelling 15 km? For how many km will the cost be ₹700?
        <Reveal>
          <M>C(15) = 100 + 900 = 1000</M> rupees. <M>100 + 60d = 700</M> → <M>60d = 600</M> → <M>d = 10</M> km.
        </Reveal>
      </Callout>

      <h2>Example 10: Linear decay</h2>
      <p>
        A tank has 3 m of water at the start of summer. After <M>t</M> months the height is <M>h(t) = 3 - 0.5t</M> metres.
      </p>
      <WaterTank />
      <Callout kind="think">
        What will be the height of the water at the end of 5 months?
        <Reveal>
          <M>h(5) = 3 - 2.5 = 0.5</M> m.
        </Reveal>
      </Callout>

      <Callout kind="key" title="Growth or decay?">
        <p>
          <b>Linear growth</b>: a quantity <b>increases</b> by a constant amount over equal intervals. In <M>y = at + b</M>, the number <M>a</M> is positive.
        </p>
        <p style={{ marginBottom: 0 }}>
          <b>Linear decay</b>: a quantity <b>decreases</b> by a constant amount over equal intervals. The number <M>a</M> is negative.
        </p>
      </Callout>

      <GrowthLab />
      <Sorter />

      <Callout kind="warn" title="Careful">
        "Grows by 10% each year" or "doubles every hour" is <b>not</b> linear: the amount added keeps getting bigger. Linear means the <i>same amount</i>{' '}
        every step.
      </Callout>

      <Callout kind="teacher">
        Play the tank animation and pause after each month: ask "how much did it drop this time?" until students say "always 0.5" without being asked. The
        sorting game is a good 3-minute exit ticket.
      </Callout>

      <h2>Exercise Set 2.4</h2>
      <QuestionList qs={ex24} />
    </article>
  )
}
