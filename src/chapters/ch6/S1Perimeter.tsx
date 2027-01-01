import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { RollLab } from './Widgets'

export default function S1Perimeter() {
  return (
    <article>
      <span className="pill">Sections 6.1 and 6.2</span>
      <h1>Around a shape</h1>
      <p className="lead">In a relay race, the runners in the outer lanes start ahead of the others. Is this fair? To answer, we must measure the way around a circle.</p>
      <Objectives items={['say what the perimeter of a shape is', 'find the perimeter of squares, rectangles and triangles', 'explain why C ÷ D is the same number for all circles', 'use C = πd = 2πr']} />

      <h2>Perimeter</h2>
      <Callout kind="first" title="From first principles: a walk around the border">
        An ant walks along the border of a shape, always forwards, until it is back at the start. The length of its way is the <b>perimeter</b>.
      </Callout>
      <ul>
        <li>Square with the side a: a + a + a + a = <b>4a</b></li>
        <li>Equilateral triangle with the side a: <b>3a</b></li>
        <li>Rectangle with the sides a and b: a + b + a + b = <b>2(a + b)</b></li>
      </ul>
      <p>If you double the side of a square, the perimeter doubles too. So perimeter ÷ side is 4 for <b>every</b> square. For every equilateral triangle it is 3. Is there such a number for circles?</p>

      <h2>Circles</h2>
      <p>The perimeter of a circle is called the <b>circumference</b> C. Its diameter is D. Roll a wheel once along a ruler: the way is exactly C.</p>
      <RollLab />
      <Callout kind="key" title="The number π">
        For all circles, C ÷ D is the same number. We call it <b>π</b> (say “pie”). It is a little more than 3.14.
        <M block tex="C = \pi D = 2\pi r" />
      </Callout>
      <Callout kind="first" title="Why is it the same for all circles?">
        All circles have the same shape. A large circle is an enlarged picture of a small one. If we enlarge a picture 5 times, each length becomes 5 times as long: the diameter, and the circumference too. So the quotient C ÷ D stays the same.
      </Callout>
      <Callout kind="think" title="Try it at home">
        Take a cotton reel with a thin thread. Measure the diameter D. Wind the thread around the reel 20 times, unwind it, and measure its length L. Then calculate L ÷ (20 D). Why 20 times, and not once?
        <Reveal>A mistake in measuring L is shared by 20 turns. So the result is much better.</Reveal>
      </Callout>

      <h2>Example</h2>
      <p>A bicycle wheel has the radius 35 cm. How far does it roll in one turn?</p>
      <M block tex="C = 2\pi r \approx 2 \times \frac{22}{7} \times 35 = 220 \text{ cm}" />
      <Callout kind="warn">Check if the question gives the <b>radius</b> or the <b>diameter</b>. C = πD, but C = <b>2</b>πr.</Callout>
      <Callout kind="life">The kilometre counter of a car counts the turns of a wheel, and multiplies by the circumference. With smaller tyres, it shows too many kilometres.</Callout>
      <Callout kind="teacher">Let each group bring one round object: a bangle, a plate, a bucket. Collect C and D in one table. The quotient is always near 3.1, and this surprises the class more than any formula.</Callout>
      <p>The questions for this lesson are in Exercise Set 6.1, at the end of lesson 6.4–6.5.</p>
    </article>
  )
}
