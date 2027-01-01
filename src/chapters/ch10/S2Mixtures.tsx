import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { ex101 } from './questions'
import { BrassBatch, Mixer } from './Widgets'

export default function S2Mixtures() {
  return (
    <article>
      <span className="pill">Section 10.1.2</span>
      <h1>Mixtures and the weighted mean</h1>
      <p className="lead">Mixing two drinks is just like combining two groups. The same formula gives the strength of the mixture.</p>
      <Objectives items={['find the concentration of a mixture', 'estimate the answer before calculating', 'use the formula for the weighted mean', 'work backwards to find an unknown quantity']} />

      <Callout kind="first" title="From first principles: what is concentration?">
        10% jaggery means that out of every 100 mL of lemonade, 10 mL is jaggery. So 500 mL of it has <M tex="0.1 \times 500 = 50" /> mL of jaggery.
        <M block tex="\text{concentration} = \frac{\text{quantity of jaggery}}{\text{total quantity}}" />
        When we pour two glasses together, no jaggery appears or disappears. We add the jaggery, and we add the volumes.
      </Callout>

      <h2>Example 3: equal quantities</h2>
      <p>
        Two glasses hold the same quantity <M>y</M> of lemonade, one with 10% and one with 20% jaggery. The mixture has
      </p>
      <M block tex="\frac{0.1y + 0.2y}{2y} = \frac{0.3y}{2y} = 0.15" />
      <p>This is 15%, midway between 10% and 20%. Equal quantities count equally.</p>

      <h2>Example 4: unequal quantities</h2>
      <p>A bowl has 500 mL with 10% jaggery. A glass has 200 mL with 20% jaggery. We mix them.</p>
      <Callout kind="think">
        Estimate first. Is the mixture 15%, more than 15%, or less?
        <Reveal>Less than 15%. There is more of the 10% lemonade, so the result is closer to 10%.</Reveal>
      </Callout>
      <Mixer />
      <M block tex="\frac{500 \times 0.1 + 200 \times 0.2}{500 + 200} = \frac{90}{700} \approx 0.129" />

      <h2>Example 5: working backwards</h2>
      <p>
        Batch A of brass weighs 200 kg and is 70% copper. Batch B weighs 120 kg and is 50% copper. Batch C is 45% copper. All three together are 55% copper. How heavy is Batch C? Find it with the slider, then follow the algebra.
      </p>
      <BrassBatch />
      <p>
        Let Batch C weigh <M>y</M> kg:
      </p>
      <M block tex="\frac{200 \times 0.7 + 120 \times 0.5 + 0.45y}{320 + y} = 0.55" />
      <p>
        So <M tex="200 + 0.45y = 176 + 0.55y" />. Then <M tex="24 = 0.1y" />, and <M tex="y = 240" /> kg.
      </p>

      <Callout kind="key" title="Weighted mean">
        If the values <M tex="x_1, x_2, \ldots, x_n" /> have the weights <M tex="w_1, w_2, \ldots, w_n" />, their <b>weighted mean</b> (or weighted average) is
        <M block tex="\bar{x} = \frac{w_1x_1 + w_2x_2 + \ldots + w_nx_n}{w_1 + w_2 + \ldots + w_n}" />
        A weight says how much a value counts: a number of people, a volume, a length, or an importance. It need not be a real weight in kg.
      </Callout>
      <Callout kind="warn" title="Common mistakes">
        <ul style={{ margin: 0 }}>
          <li>Divide by the <b>sum of the weights</b>, not by the number of values.</li>
          <li>The weighted mean must lie between the smallest and the largest value. If it does not, look for a mistake.</li>
          <li>Plain water has a concentration of 0%. It still counts in the total volume.</li>
        </ul>
      </Callout>
      <Callout kind="life" title="From ancient India">
        Brahmagupta wrote down this formula around 628 CE, to find the mean depth of a pit dug to different depths. Around 750 CE, Śrīdharācārya used it to find the purity of melted gold. You will solve his problem in Question 3 below.
      </Callout>
      <Callout kind="teacher">
        Bring two jugs of water with different amounts of food colour. Ask the class to predict the colour before pouring. Insist on an estimate (“closer to which one?”) for every mixture problem.
      </Callout>

      <h2>Exercise Set 10.1</h2>
      <QuestionList qs={ex101} />
    </article>
  )
}
