import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { ex131 } from './questions'
import { FruitCart } from './Widgets'

export default function S1Equations() {
  return (
    <article>
      <span className="pill">Section 13.1</span>
      <h1>Linear equations in two variables</h1>
      <p className="lead">One unknown gives one variable. What if two things are unknown at the same time?</p>
      <Objectives items={['turn a situation with two unknowns into an equation', 'write an equation in standard form ax + by + c = 0', 'read off a, b and c']} />

      <h2>At the fruit cart</h2>
      <p>
        Mangoes cost ₹60 per kg and bananas cost ₹50 per kg. Radha buys some of each and pays ₹280. We do not know how much she bought. So let <M>x</M> be the number of kilograms of mangoes, and <M>y</M> the number of kilograms of bananas.
      </p>
      <FruitCart />
      <Callout kind="first" title="From first principles: building the equation">
        <ul style={{ margin: 0 }}>
          <li>1 kg of mangoes costs ₹60, so <M>x</M> kg cost ₹<M>60x</M>.</li>
          <li>1 kg of bananas costs ₹50, so <M>y</M> kg cost ₹<M>50y</M>.</li>
          <li>Both together cost ₹280: <M>60x + 50y = 280</M>.</li>
        </ul>
        The left side and the right side are two names for the same amount of money.
      </Callout>

      <h2>Standard form</h2>
      <Callout kind="key" title="Linear equation in two variables">
        An equation that can be written as <M>ax + by + c = 0</M>, where <M>a</M> and <M>b</M> are not both 0. This is the <b>standard form</b>.
      </Callout>
      <p>To get there, bring everything to the left side. For example:</p>
      <ul>
        <li>
          <M>60x + 50y = 280</M> becomes <M>60x + 50y - 280 = 0</M>: <M>a = 60</M>, <M>b = 50</M>, <M>c = -280</M>.
        </li>
        <li>
          <M>5x = 3y</M> becomes <M>5x - 3y + 0 = 0</M>: <M>a = 5</M>, <M>b = -3</M>, <M>c = 0</M>.
        </li>
        <li>
          <M>x = 8</M> becomes <M tex="1x + 0y - 8 = 0" />: <M>a = 1</M>, <M>b = 0</M>, <M>c = -8</M>.
        </li>
      </ul>
      <Callout kind="think">
        Why must <M>a</M> and <M>b</M> not both be 0?
        <Reveal>Then no variable is left. The equation would say <M>c = 0</M>, which is just true or false, whatever x and y are.</Reveal>
      </Callout>
      <Callout kind="warn">
        <ul style={{ margin: 0 }}>
          <li>In <M>60x + 50y = 280</M> the constant <M>c</M> is −280, not 280. In standard form everything is on the left.</li>
          <li>Fractions can be removed: multiply the whole equation by a common denominator. <M tex="\frac{1}{4}x + \frac{3}{5}y - \frac{1}{2} = 0" /> times 20 gives <M>5x + 12y - 10 = 0</M>.</li>
        </ul>
      </Callout>
      <Callout kind="teacher">
        Play shop: put prices on two items and name a total. Each group finds a combination that fits. Write all the pairs on the board. This prepares the idea of the next lesson: one equation, many solutions.
      </Callout>

      <h2>Exercise Set 13.1</h2>
      <QuestionList qs={ex131} />
    </article>
  )
}
