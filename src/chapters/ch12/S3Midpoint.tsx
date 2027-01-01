import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { numIs } from '../../lib/checkers'
import { MidpointLab, MidpointProof } from './Widgets'

export default function S3Midpoint() {
  return (
    <article>
      <span className="pill">Section 12.3.1</span>
      <h1>The Midpoint Theorem</h1>
      <p className="lead">A fact about triangles, proved with the help of a parallelogram.</p>
      <Objectives items={['discover and state the Midpoint Theorem', 'follow its proof', 'use its converse to find midpoints']} />

      <h2>Cut a triangle</h2>
      <p>
        Cut out a paper triangle. Mark the midpoint of each side by folding, join the midpoints, and cut along the lines. Compare the four pieces. You can do the same experiment here.
      </p>
      <MidpointLab />
      <Callout kind="key" title="Theorem 6: the Midpoint Theorem">
        The segment that joins the midpoints of two sides of a triangle is <b>parallel</b> to the third side and has <b>half</b> its length.
      </Callout>
      <Callout kind="first" title="From first principles: why not use congruence at once?">
        To show that the four small triangles are congruent, we would need the lengths PQ, QR and PR. We do not know them yet. So we make the problem smaller, and study only <b>one</b> of the new segments.
      </Callout>
      <MidpointProof />
      <p className="muted">The new line through C seems to come from nowhere. Such a helper line is called an auxiliary construction. With practice you will find some yourself.</p>

      <h2>The converse</h2>
      <p>Now start with only one midpoint, and draw a parallel line.</p>
      <Callout kind="key" title="Theorem 7: converse of the Midpoint Theorem">
        The line through the midpoint of one side of a triangle, parallel to another side, <b>bisects</b> the third side.
      </Callout>
      <Callout kind="think" title="A short and clever proof">
        Let P be the midpoint of AB, and let the line through P parallel to BC meet AC at Q. Why must Q be the midpoint of AC? (Hint: call the real midpoint M.)
        <Reveal>
          By the Midpoint Theorem, PM ∥ BC. But PQ ∥ BC as well, and there is only <b>one</b> line through P parallel to BC. So PM and PQ are the same line. It meets AC in one point, so M = Q.
        </Reveal>
      </Callout>
      <Callout kind="life">
        On ruled paper the lines are equally spaced. Draw a slanted line across 4 spaces: the middle ruled line cuts it exactly in half. No measuring is needed, only Theorem 7.
      </Callout>
      <Callout kind="warn">
        To use Theorem 6 you need <b>two</b> midpoints, and you get a parallel line. To use Theorem 7 you need <b>one</b> midpoint and a parallel line, and you get the second midpoint.
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch12-qc-3',
          text: (
            <>
              In ∆ABC, P and Q are the midpoints of AB and AC. <M>BC = 14</M> cm and ∠B = 50°.
            </>
          ),
          check: {
            kind: 'parts',
            parts: [
              { type: 'text', label: 'PQ, in cm:', check: numIs(7) },
              { type: 'text', label: '∠APQ, in degrees:', check: numIs(50) },
            ],
          },
          hints: ['PQ ∥ BC. Which angles are corresponding angles?'],
          steps: ['PQ is half of BC: 14 ÷ 2 = 7 cm.', 'PQ ∥ BC with transversal AB, so ∠APQ = ∠ABC = 50° (corresponding angles).'],
        }}
      />
      <Callout kind="teacher">
        Do the paper cutting before showing the theorem. Stack the four pieces on top of each other, so that everybody sees they are equal. Exercises on this section are at the end of the next lesson.
      </Callout>
    </article>
  )
}
