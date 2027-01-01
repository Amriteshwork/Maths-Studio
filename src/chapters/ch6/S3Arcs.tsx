import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { TwoCircles } from './figures'
import { ex61 } from './questions'
import { ArcLab, TrackLab, TwoPaths } from './Widgets'

export default function S3Arcs() {
  return (
    <article>
      <span className="pill">Sections 6.4 and 6.5</span>
      <h1>Arcs and athletics tracks</h1>
      <p className="lead">Now we can solve the riddle of the relay race.</p>
      <Objectives items={['find the length of an arc', 'find the perimeter of shapes with arcs', 'calculate the stagger on a track']} />

      <h2>A part of the circle</h2>
      <Callout kind="first" title="From first principles: share the pizza crust">
        Cut a pizza into 4 equal slices. Each slice has a quarter of the crust. Its angle is a quarter of 360°, that is 90°. The same idea works for every angle: an angle of 1° gets <M tex="\frac{1}{360}" /> of the circle.
      </Callout>
      <ArcLab />
      <Callout kind="key" title="Length of an arc">
        If the arc has the angle θ° at the centre:
        <M block tex="\text{arc} = 2\pi r \times \frac{\theta}{360}" />
      </Callout>
      <Callout kind="warn">The perimeter of a <b>sector</b> is not only the arc. Add the two radii: arc + 2r.</Callout>

      <h2>The 400 m track</h2>
      <p>The track has two straight parts of 84.39 m, and two half circles with the radius 36.5 m. Runners keep 0.3 m away from the inner line. So they run on a radius of 36.8 m.</p>
      <M block tex="2 \times 84.39 + 2\pi \times 36.8 \approx 168.78 + 231.22 = 400 \text{ m}" />
      <TrackLab />
      <Callout kind="key" title="Why the radius does not matter">
        The next lane has the radius r + w. One round is longer by <M tex="2\pi(r + w) - 2\pi r = 2\pi w" />. So only the width w of the lane counts: 2π × 1.22 ≈ 7.67 m.
      </Callout>
      <Callout kind="think">
        A school has a 200 m track with lanes of the same width. Do the runners need a smaller stagger for a race of 400 m?
        <Reveal>No, a larger one! They run two rounds. Each round needs 7.67 m for each lane. So the stagger is about 15.33 m for each lane.</Reveal>
      </Callout>
      <Callout kind="life">Put a rope tightly around the Earth at the equator. Now make it 1 m longer, and lift it evenly. How high is it? 1 ÷ 2π ≈ 0.16 m: 16 cm, high enough for a cat! With a football instead of the Earth, it is the same 16 cm.</Callout>

      <h2>Two circles</h2>
      <p>Two circles with the radius r go through each other’s centres. How long is the red line around both?</p>
      <div className="grid2">
        <TwoCircles />
        <div>
          <p>AB, AC and BC are all equal to r. So ∆ABC is equilateral, and ∠CAB = 60°. In the same way ∠BAD = 60°.</p>
          <p>So ∠CAD = 120°, and each dashed arc is a third of a circle. Each red arc is two thirds.</p>
          <M block tex="2 \times \frac{2}{3} \times 2\pi r = \frac{8}{3}\pi r" />
        </div>
      </div>

      <h2>A puzzle</h2>
      <p>Two ways lead from P to Q. Which one is longer? First guess. Then move the sliders.</p>
      <TwoPaths />
      <Callout kind="teacher">For the shapes in Question 5, let the students first draw over the perimeter with a coloured pencil. Most mistakes come from adding dashed lines.</Callout>

      <h2>Exercise Set 6.1</h2>
      <p className="muted">Use π ≈ 22/7. Rounded answers are accepted.</p>
      <QuestionList qs={ex61} />
    </article>
  )
}
