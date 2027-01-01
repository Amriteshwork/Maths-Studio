import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Median, TriBox } from './figures'
import { CutLab, Rect40, ShearLab, TriangleLab } from './Widgets'

export default function S4Area() {
  return (
    <article>
      <span className="pill">Sections 6.6 to 6.8</span>
      <h1>Parallelograms and triangles</h1>
      <p className="lead">We know the area of a rectangle. All other areas in this lesson come from it, by cutting and moving.</p>
      <Objectives items={['explain the area of a parallelogram, also of a thin one', 'explain the area of a triangle, also with an obtuse angle', 'use the theorem about medians']} />

      <h2>Rectangle</h2>
      <Callout kind="first" title="From first principles: counting squares">
        Area means: how many unit squares cover the shape? A rectangle of 5 by 3 has 3 rows with 5 squares. So its area is 5 × 3 = 15 square units.
      </Callout>
      <p>A rectangle with the sides a and b has the area <b>ab</b>. For a square with the side a this is <b>a²</b>.</p>

      <h2>Parallelogram</h2>
      <ShearLab />
      <Callout kind="key" title="Area of a parallelogram">
        <M block tex="\text{area} = \text{base} \times \text{height} = bh" />
      </Callout>
      <p><b>Why, also for thin parallelograms?</b> Look at the large shape: the parallelogram with the left green triangle. It is the same as the rectangle with the right green triangle. The triangles are congruent. Take one away from the large shape: the rest must be equal.</p>
      <Callout kind="warn">The height is <b>perpendicular</b> to the base. It is not the slanting side! Two parallelograms with the same sides can have different areas.</Callout>

      <h2>Triangle</h2>
      <TriangleLab />
      <Callout kind="key" title="Area of a triangle">
        <M block tex="\text{area} = \frac{1}{2} \times \text{base} \times \text{height}" />
      </Callout>
      <p>Two congruent triangles always form a parallelogram. So one triangle is half of it. There is another way, with a rectangle:</p>
      <div className="grid2">
        <div><TriBox /><p className="small">Angle at F acute: the two right-angled triangles are halves of two rectangles. <b>Add</b> them.</p></div>
        <div><TriBox obtuse /><p className="small">Angle at F obtuse: the foot J is outside. <b>Subtract</b> ∆EJF from ∆EJG.</p></div>
      </div>

      <h2>The median</h2>
      <div className="grid2">
        <Median />
        <div>
          <p>D is the midpoint of BC. The two triangles have equal bases, BD = DC, and the same height h. So their areas are equal.</p>
          <Callout kind="key" title="Theorem">A median cuts a triangle into two triangles with equal area.</Callout>
        </div>
      </div>
      <p>The two triangles usually have different shapes. Can we still cut one of them into pieces, and cover the other one? Yes!</p>
      <CutLab />

      <h2>Same perimeter, different area</h2>
      <p>You have 40 m of fence for a rectangular garden. Which garden is the largest?</p>
      <Rect40 />
      <Callout kind="think">
        Is there a rectangle with the smallest area?
        <Reveal>No. You can always make the rectangle thinner. Its area comes as close to 0 as you like, but it is never 0.</Reveal>
      </Callout>
      <Callout kind="life">Farmers know this: fields with the same border can have very different sizes. In old times, land was sometimes measured by walking around it. This was unfair to people with long and thin fields.</Callout>
      <Callout kind="teacher">A frame of four sticks with pins shows the parallelogram best. Push it: the sides stay, and the area disappears. Ask: “What exactly became smaller?”</Callout>
      <p>The questions for this lesson are in Exercise Set 6.2, after lesson 6.9.</p>
    </article>
  )
}
