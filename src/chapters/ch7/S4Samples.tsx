import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { BLUE, FreqBars, GREEN, ORANGE } from './figures'
import { SampleLab } from './Widgets'

export default function S4Samples() {
  return (
    <article>
      <span className="pill">Section 7.2.3</span>
      <h1>Learning from a sample</h1>
      <p className="lead">You want to buy fruit for 1500 students. You cannot ask all of them. Is it enough to ask 50?</p>
      <Objectives items={['use data to estimate a probability', 'say what population and sample mean', 'estimate a number for the whole population', 'name two reasons why a sample can be wrong']} />

      <h2>Fifty students and their fruit</h2>
      <FreqBars names={['mango', 'apple', 'banana', 'grapes']} counts={[20, 15, 10, 5]} colors={[ORANGE, '#dc2626', '#ca8a04', GREEN]} />
      <p>We pick one of these 50 students at random. The probability that they like mangoes best is</p>
      <M block tex="\frac{20}{50} = 0.4 = 40\%" />
      <p>Now we use this number for the whole school:</p>
      <M block tex="0.4 \times 1500 = 600" />
      <p>So we buy about 600 mangoes.</p>
      <Callout kind="first" title="From first principles: one spoon of soup">
        To know if the soup has enough salt, you do not eat the whole pot. One spoon is enough, <b>if you stir first</b>. The pot is the population. The spoon is the sample. Stirring means: everybody has the same chance to be chosen.
      </Callout>
      <Callout kind="key" title="Population and sample">
        The <b>population</b> is the whole group: 1500 students. The <b>sample</b> is the part that we really ask: 50 students.
        <M block tex="\text{estimate} = \text{relative frequency in the sample} \times \text{size of the population}" />
      </Callout>

      <h2>How good is a sample?</h2>
      <SampleLab />
      <p>Do this: 1. Take 20 samples with 10 students. 2. Take 20 samples with 500 students. 3. Ask only one class. Then show the truth each time.</p>
      <Callout kind="key" title="A good sample">
        <ul style={{ margin: 0 }}>
          <li>It is <b>large</b>. Then luck has less influence.</li>
          <li>It is <b>representative</b>. All parts of the population are in it, and nobody is preferred.</li>
        </ul>
      </Callout>
      <Callout kind="warn">A larger sample does <b>not</b> repair an unfair choice. If you only ask the football team, 1000 answers are as useless as 10.</Callout>
      <Callout kind="think">
        A website asks: “Do you use the internet?” 100% say yes. What is wrong?
        <Reveal>Only people who use the internet can answer. The sample is biased.</Reveal>
      </Callout>
      <Callout kind="life">Before an election, a few thousand people are asked, and not hundreds of millions. Insurance companies use data from past years to estimate how many accidents will happen next year.</Callout>
      <Callout kind="teacher">Put 200 beans in a jar, and mark 60 of them. Each group draws 10 beans, estimates the number of marked beans, and puts them back. Then put all samples together. The large sample wins almost always.</Callout>
      <p style={{ color: BLUE }}><b>Word check:</b> a sample <b>space</b> is something else. It is the list of all possible outcomes.</p>
    </article>
  )
}
