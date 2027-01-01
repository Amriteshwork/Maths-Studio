import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex102, ex103 } from './questions'
import { WeightLab } from './Widgets'

export default function S3Weights() {
  return (
    <article>
      <span className="pill">Section 10.1.3</span>
      <h1>Choosing your own weights</h1>
      <p className="lead">Sometimes the weights are not counts or volumes. We choose them, to show what matters more.</p>
      <Objectives items={['combine marks that have different importance', 'read a ratio such as 3 : 2 : 5 as a set of weights', 'update an average when values are added or removed']} />

      <h2>Example 6: Rehmat’s marks</h2>
      <p>
        Rehmat got 60% in internal tests, 64% in the project and 73% in the final exam. The school combines them in the ratio 3 : 2 : 5. So the final exam counts the most.
      </p>
      <WeightLab
        title="Rehmat’s annual score"
        min={55}
        max={80}
        unit="%"
        items={[{ name: 'Tests', value: 60 }, { name: 'Project', value: 64 }, { name: 'Exam', value: 73 }]}
        presets={[{ name: 'School’s ratio 3 : 2 : 5', w: [3, 2, 5] }, { name: 'Equal 1 : 1 : 1', w: [1, 1, 1] }, { name: 'Doubled 6 : 4 : 10', w: [6, 4, 10] }]}
      />
      <Callout kind="first" title="What does a weight of 3 really do?">
        It is the same as writing the value 3 times. The ratio 3 : 2 : 5 turns three marks into the ten numbers 60, 60, 60, 64, 64, 73, 73, 73, 73, 73. Their ordinary average is 67.3.
      </Callout>
      <Callout kind="think">
        Press “Doubled 6 : 4 : 10”. What happens to the annual score, and why?
        <Reveal>It does not change. Every number is now written twice as often, so the average stays the same. Only the ratio of the weights matters.</Reveal>
      </Callout>

      <h2>Rating a restaurant</h2>
      <p>A customer gives 5 for food, 3 for service and 4 for ambience. Which aspect should count the most? You decide.</p>
      <WeightLab
        title="Combined rating of the hotel"
        min={1}
        max={6}
        unit=""
        items={[{ name: 'Food', value: 5 }, { name: 'Service', value: 3 }, { name: 'Ambience', value: 4 }]}
        presets={[{ name: 'Textbook 4 : 3 : 2', w: [4, 3, 2] }, { name: 'Only food matters', w: [1, 0, 0] }, { name: 'Service first 2 : 5 : 2', w: [2, 5, 2] }]}
      />
      <Callout kind="life">
        A shop that keeps improving its furniture can give reviews from the last 3 months twice the weight of older ones. Then the rating describes the products it sells now.
      </Callout>

      <h2>Adding or removing a value</h2>
      <Callout kind="key" title="Work with the total">
        To update an average: change it back to a total, add or subtract, and divide by the new count. For example, 20 days with an average of 40 km, and then a day of 61 km: (20 × 40 + 61) ÷ 21 = 861 ÷ 21 = 41 km.
      </Callout>
      <Callout kind="warn">
        Marks with different maximums cannot be combined directly. Change 35 out of 50 and 44 out of 60 into percentages first.
      </Callout>
      <Callout kind="teacher">
        Let the class vote on the weights for the restaurant before they see the result. Then ask: “Who would want service to count more? Who would not?” This shows that weights are a choice that should be explained.
      </Callout>

      <h2>Exercise Set 10.2</h2>
      <QuestionList qs={ex102} />
      <h2>Exercise Set 10.3</h2>
      <QuestionList qs={ex103} />
    </article>
  )
}
