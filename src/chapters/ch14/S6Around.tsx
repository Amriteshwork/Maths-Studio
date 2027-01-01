import { Question } from '../../components/Question'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { estimate } from './checks'
import { Golgappas, PackingLab, StringGap } from './Widgets'

export default function S6Around() {
  return (
    <article>
      <span className="pill">Section 14.6</span>
      <h1>Areas and volumes around us</h1>
      <p className="lead">How many golgappas? How many tennis balls? Nobody knows exactly, but you can find a good estimate.</p>
      <Objectives items={['recognise solids in daily life', 'make a guesstimate in five steps', 'write down your assumptions', 'explain why spheres leave gaps']} />

      <h2>What is a guesstimate?</h2>
      <Callout kind="key" title="Five steps">
        <ol style={{ margin: 0 }}>
          <li>
            <b>Guess</b> first: hundreds, thousands or lakhs?
          </li>
          <li>
            <b>Model:</b> which simple solids are close enough?
          </li>
          <li>
            <b>Assume:</b> write down every number that you choose.
          </li>
          <li>
            <b>Calculate</b> with rounded numbers.
          </li>
          <li>
            <b>Compare</b> with your guess. Is the result sensible?
          </li>
        </ol>
      </Callout>
      <Callout kind="warn">Write “about 1,900”, not “1,847.99”. Your assumptions are rough, so many digits would only pretend to be exact.</Callout>

      <h2>Lallan’s golgappas</h2>
      <Golgappas />

      <h2>A classroom full of tennis balls</h2>
      <Callout kind="first" title="From first principles: why not just divide the volumes?">
        Cubes fill a box completely. Spheres do not: there is always air between them. So “volume of the room ÷ volume of a ball” is too large. This is also why we measure volumes with cubes, and not with balls.
      </Callout>
      <PackingLab />

      <h2>A string around the Earth</h2>
      <p>A string lies tightly around the equator. Another string is only 1 m longer, and floats at the same height everywhere. Could an ant crawl under it? Could a cat?</p>
      <StringGap />
      <Callout kind="think">
        Why does the size of the ball not matter?
        <Reveal>The circumference is 2π × radius. So each extra metre of string gives the same extra radius, 1/(2π) m ≈ 16 cm, for a small ball as well as for Jupiter. The proof is in Question 10 of the end-of-chapter exercises.</Reveal>
      </Callout>

      <h3>Try one yourself</h3>
      <Question
        q={{
          id: 'ch14-qc-6',
          text: 'About how many litres of water does a bathing bucket hold? Measure it, or imagine one.',
          check: { kind: 'parts', parts: [{ type: 'text', label: 'Litres, about:', check: estimate(8, 30) }] },
          hints: ['Treat it as a cylinder with the average radius.', '1 litre = 1000 cm³'],
          steps: ['Assumption: average radius 13 cm, height 28 cm.', 'V ≈ 3.14 × 13 × 13 × 28 ≈ 14,900 cm³.', 'So it holds about 15 litres.'],
        }}
      />
      <Callout kind="life">Engineers, doctors and cooks estimate all the time: how much concrete for a pillar, how much medicine for a body, how much rice for 200 guests.</Callout>
      <Callout kind="teacher">
        Let groups estimate the same quantity without talking to each other, and write their assumptions on the board. Discuss the assumptions, not the results. Different answers are the point of the exercise.
      </Callout>
    </article>
  )
}
