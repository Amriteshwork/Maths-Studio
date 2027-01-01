import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { draws, oneEach } from '../../lib/chance'
import { Tree } from './figures'
import { ex74 } from './questions'
import { TreeLab } from './Widgets'

export default function S7Trees() {
  return (
    <article>
      <span className="pill">Section 7.4</span>
      <h1>Tree diagrams</h1>
      <p className="lead">Some experiments have several steps: toss, and toss again. A tree shows every possible story from the beginning to the end.</p>
      <Objectives items={['draw a tree for an experiment with several steps', 'read the sample space from the tree', 'multiply along a path, and add different paths', 'see the difference between “put back” and “not put back”']} />

      <h2>Two tosses of a coin</h2>
      <Tree tree={draws({ H: 1, T: 1 }, 2, true)} heads={['first', 'second']} on={(n) => n.join('') === 'HH'} />
      <p>Start at the left point. Each branch is one possible result, and its probability stands on it. A <b>path</b> from the left to the right is one complete outcome. So S = {'{HH, HT, TH, TT}'}, and P(HH) = ¼.</p>

      <h2>The two rules</h2>
      <Callout kind="first" title="From first principles: a part of a part">
        100 children walk through a garden. At the first fork, half of them go to the left: 50. At the next fork, half of <b>these</b> go to the left: 25. So 25 of 100 took “left, left”. A half of a half is a quarter: <M tex="\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}" />.
      </Callout>
      <Callout kind="key" title="Rules for trees">
        <ul style={{ margin: 0 }}>
          <li><b>Along a path: multiply.</b></li>
          <li><b>Several paths fit: add their products.</b></li>
          <li>Check: the branches from one point add up to 1. All products together add up to 1.</li>
        </ul>
      </Callout>
      <p>The book does not explain these rules. You find the proof under “Gaps filled”.</p>

      <h3>Example: branches that are not equal</h3>
      <p>Basket A has 1 apple and 2 oranges. Basket B has 1 banana and 1 mango. You take one fruit from each.</p>
      <Tree tree={oneEach({ apple: 1, orange: 2 }, { banana: 1, mango: 1 })} heads={['basket A', 'basket B']} on={(n) => n[1] === 'mango'} />
      <p>P(mango) uses two paths: <M tex="\frac{1}{3} \times \frac{1}{2} + \frac{2}{3} \times \frac{1}{2} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}" />.</p>
      <Callout kind="warn">The tree has 4 paths, but P(apple, banana) is not ¼. You may count paths only if all paths are equally likely.</Callout>

      <h2>Put back or not?</h2>
      <p>A basket has 4 red and 5 blue balls. You draw a ball and lay it aside. Then only 8 balls are left, and the second branches have new numbers.</p>
      <TreeLab />
      <Callout kind="key" title="With and without replacement">
        <ul style={{ margin: 0 }}>
          <li>Put back: the second step has the same numbers. The steps are <b>independent</b>.</li>
          <li>Not put back: one ball is missing. The second step <b>depends</b> on the first.</li>
        </ul>
      </Callout>
      <Callout kind="think">
        A coin is tossed two times. What is the probability of one head and one tail?
        <Reveal>Two paths fit: HT and TH. ¼ + ¼ = ½.</Reveal>
      </Callout>
      <Callout kind="life">A plane has two engines. If each one fails with the probability 1/1000, and the engines are independent, both fail with the probability 1/1000 × 1/1000 = one in a million. This is why important machines have a second copy of everything.</Callout>
      <Callout kind="teacher">Let 16 students walk the tree of four tosses on the floor of the school yard. Each one tosses a coin at each fork. Afterwards, count who stands where. The middle is full, and the two ends are almost empty.</Callout>

      <h2>Exercise Set 7.4</h2>
      <QuestionList qs={ex74} />
    </article>
  )
}
