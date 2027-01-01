import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Cups } from './figures'
import { Tally, TrialLab } from './Widgets'

export default function S2Experiments() {
  return (
    <article>
      <span className="pill">Section 7.2.1</span>
      <h1>Experimental probability</h1>
      <p className="lead">How likely is it that a paper cup lands on its side? You cannot calculate it. But you can try it, again and again.</p>
      <Objectives items={['use the words trial, outcome and sample space', 'calculate a relative frequency', 'find an experimental probability with your own data']} />

      <h2>Three words</h2>
      <ul>
        <li><b>Trial</b>: you do the experiment once. One toss is one trial.</li>
        <li><b>Outcome</b>: one single result, for example T.</li>
        <li><b>Sample space</b>: the list of all possible outcomes. Coin: {'{H, T}'}. Die: {'{1, 2, 3, 4, 5, 6}'}.</li>
      </ul>

      <h2>Count and divide</h2>
      <Callout kind="first" title="From first principles: why divide?">
        Asha hit the target 8 times. Ravi hit it 9 times. Who is better? You cannot say! Asha had 10 shots, and Ravi had 30. So 8 of 10 is much better than 9 of 30. The count alone says nothing. We need the <b>part of the whole</b>.
      </Callout>
      <Callout kind="key" title="Experimental probability">
        <M block tex="\text{experimental probability} = \frac{\text{number of times the event occurred}}{\text{total number of trials}}" />
        This fraction is also called the <b>relative frequency</b>.
      </Callout>
      <p><b>Example:</b> you roll a die 50 times, and a 4 comes 8 times. The experimental probability of a 4 is <M tex="\frac{8}{50} = 0.16" />, or 16%.</p>
      <TrialLab />
      <p>Press “10 times”, then “Start again”, and “10 times” again. You get other numbers! An experimental probability depends on your trials. With 1000 rolls it changes much less.</p>

      <h2>Your own experiment</h2>
      <Cups />
      <Tally />
      <Callout kind="warn">Do not stop when you like the result. Decide <b>before</b> the experiment how many trials you will do.</Callout>
      <Callout kind="think">
        In your experiment, a cup never lands on its top in 20 tosses. Is this outcome impossible?
        <Reveal>No. The experimental probability is 0 in these 20 trials. But with more trials it may happen. An experiment cannot prove that something is impossible.</Reveal>
      </Callout>
      <Callout kind="life">Factories test lamps, tyres and phones in this way. Doctors test medicines in this way: how many of 1000 patients become healthy?</Callout>
      <Callout kind="life" title="Snakes and Ladders">This game comes from ancient India. It is based on Jñān-Chaupaṛ, a dice game that was used for teaching. The ladders stand for virtues, and the snakes for vices.</Callout>
      <Callout kind="teacher">Let each pair toss a cup 20 times. Write the results of all pairs in one table, and add them step by step: 20, 40, 60, …. The class sees how the relative frequency settles down.</Callout>
      <p>The questions for this lesson are in Exercise Set 7.2, at the end of the lesson “The long run”.</p>
    </article>
  )
}
