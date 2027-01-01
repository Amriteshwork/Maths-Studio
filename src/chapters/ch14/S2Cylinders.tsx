import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { RoundFig } from './figures'
import { ex142 } from './questions'
import { CylinderLab, SlantedStack, Unroll } from './Widgets'

export default function S2Cylinders() {
  return (
    <article>
      <span className="pill">Section 14.2</span>
      <h1>Right circular cylinder</h1>
      <p className="lead">Pipes, tins, glasses and drums: a cylinder is a circle with a height.</p>
      <Objectives items={['describe a right circular cylinder and its cross-sections', 'find the curved surface by unrolling it', 'choose the right formula for open and closed cylinders', 'find the volume as base × height']} />

      <div className="grid2">
        <RoundFig kind="cylinder" r={2} h={4} />
        <div>
          <p>
            <b>Circular</b> means that the base is a circle. <b>Right</b> means that the axis stands perpendicular to the base. If the axis is inclined, the cylinder is called <b>oblique</b>.
          </p>
          <p>
            A <b>cross-section</b> is the shape of a very thin slice. Cut a cylinder parallel to its base: you get a circle. Cut it along its axis: you get a rectangle.
          </p>
        </div>
      </div>
      <Callout kind="life" title="Slices in a hospital">
        An MRI scan shows a body in thin slices. Doctors look at one cross-section after the other, and so they can see inside without cutting.
      </Callout>

      <h2>The curved surface</h2>
      <Callout kind="first" title="From first principles: make it flat">
        We know the area of a rectangle, but not of a curved surface. So we cut the paper label of a tin from top to bottom, and roll it out flat. Nothing is stretched, so the area stays the same.
      </Callout>
      <Unroll />
      <Callout kind="key" title="Which circles belong to the surface?">
        <Table
          head={['Cylinder', 'Surface', 'Formula']}
          rows={[
            ['Pipe, label (open at both ends)', 'curved surface only', <M key="a" tex="2\pi rh" />],
            ['Tumbler (open at the top)', 'curved surface + 1 circle', <M key="b" tex="2\pi rh + \pi r^2" />],
            ['Biscuit tin (closed)', 'curved surface + 2 circles', <M key="c" tex="2\pi rh + 2\pi r^2 = 2\pi r(h + r)" />],
          ]}
        />
      </Callout>
      <Callout kind="warn">
        Read carefully: is the <b>radius</b> or the <b>diameter</b> given? Is there a lid? These are the two most common mistakes with cylinders.
      </Callout>

      <h2>The volume</h2>
      <SlantedStack />
      <Callout kind="key" title="Volume of a cylinder">
        <M tex="V = \text{area of base} \times \text{height} = \pi r^2h" />
      </Callout>
      <Callout kind="think">
        You roll a sheet of A4 paper to a tube, once the long way and once the short way. Do both tubes have the same volume?
        <Reveal>
          No! Both have the same curved surface, because it is the same sheet. But the short and wide tube holds more, because the radius is squared in <M tex="\pi r^2h" />. Try it with rice.
        </Reveal>
      </Callout>
      <CylinderLab />
      <Callout kind="teacher">
        Do the A4 experiment in class: put the thin tube inside the wide one, fill the thin one with rice, and lift it. Let the class vote before you lift.
      </Callout>

      <h2>Exercise Set 14.2</h2>
      <p className="muted">You may type answers with π as 48π, or as a number.</p>
      <QuestionList qs={ex142} />
    </article>
  )
}
