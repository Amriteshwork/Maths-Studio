import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { Table } from './figures'
import { GroupMeans } from './Widgets'

export default function S1Averages() {
  return (
    <article>
      <span className="pill">Section 10.1.1</span>
      <h1>Average of averages</h1>
      <p className="lead">You know the average of two groups. How do you find the average of everybody together?</p>
      <Objectives items={['find the combined average of two or more groups', 'explain why the sizes of the groups matter', 'say when you may simply average the averages']} />

      <Callout kind="first" title="From first principles: what is an average?">
        <p>
          Three children have 2, 3 and 7 sweets. They share them equally. There are 12 sweets, so each gets <M>12 \div 3 = 4</M>. The average, 4, is the <b>equal share</b>.
        </p>
        <p style={{ marginBottom: 0 }}>
          We can also go backwards: if 3 children have an average of 4 sweets, they have <M tex="4 \times 3 = 12" /> sweets altogether. So <b>average × count = total</b>. This one idea solves almost every problem here.
        </p>
      </Callout>

      <h2>Example 1: the badminton academy</h2>
      <Table head={['', 'Heights (cm)', 'Average (cm)']} rows={[['8 seniors', '165, 169, 164, 167, 170, 159, 164, 166', '165.5'], ['3 juniors', '146, 149, 153', '149.33']]} />
      <p>Two students find the average height of the whole group in two ways:</p>
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          <b>Method 1</b>
          <M block tex="\frac{165.5 + 149.33}{2} \approx 157.42" />
        </div>
        <div className="card" style={{ margin: 0 }}>
          <b>Method 2</b>
          <M block tex="\frac{\text{sum of all 11 heights}}{11} = \frac{1772}{11} \approx 161.09" />
        </div>
      </div>
      <Callout kind="think">
        Method 2 is correct: it follows the meaning of an average. Why did Method 1 not work?
        <Reveal>It treats the two averages equally, but 165.5 stands for 8 people and 149.33 for only 3.</Reveal>
      </Callout>
      <p>
        Shreyas has a faster way. He does not need the separate heights, only the averages and the counts:
      </p>
      <M block tex="\frac{165.5 \times 8 + 149.33 \times 3}{8 + 3} = \frac{1324 + 448}{11} \approx 161.09" />
      <p>
        <M tex="165.5 \times 8" /> gives back the sum of the seniors’ heights, because average × count = total.
      </p>
      <GroupMeans />
      <p className="muted">Think of the line as a seesaw. Bigger groups are heavier, so the balance point moves towards them.</p>

      <Callout kind="key" title="Combining two averages">
        If <M>n</M> values have the average <M>a</M>, and <M>m</M> values have the average <M>b</M>, then all of them together have the average
        <M block tex="\frac{an + bm}{n + m}" />
      </Callout>

      <h2>Example 2: when the simple way works</h2>
      <p>Jaspreet cycled on 5 weekdays in each of 3 weeks. Her weekly averages were 12.8, 15.8 and 18 minutes.</p>
      <M block tex="\frac{12.8 \times 5 + 15.8 \times 5 + 18 \times 5}{15} = \frac{12.8 + 15.8 + 18}{3} \approx 15.53" />
      <p>Every week has the same number of days. The 5 is a common factor and cancels, so each average counts equally.</p>
      <Callout kind="warn">Do not add the averages and divide by the number of groups unless the groups have the same size.</Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch10-qc-1',
          text: '10 boys have an average of 6 books each. 30 girls have an average of 10 books each. What is the average for all 40 children?',
          check: { kind: 'num', answers: [{ value: 9 }] },
          hints: ['How many books do the boys have altogether? And the girls?'],
          steps: [<M key="1" tex="10 \times 6 + 30 \times 10 = 60 + 300 = 360" />, <M key="2" tex="360 \div 40 = 9" />, 'The answer is closer to 10, because there are more girls.'],
        }}
      />
      <Callout kind="teacher">
        Before any calculation, ask for an estimate: “Will the answer be above or below the midpoint?” Act out the seesaw with students standing on a line on the floor. For weaker students, return to “average × count = total” every time.
      </Callout>
    </article>
  )
}
