import { Question } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { valueIs } from './checks'
import { PyramidLab, ThreePyramids } from './Widgets'

export default function S4Pyramids() {
  return (
    <article>
      <span className="pill">Section 14.4</span>
      <h1>Pyramidal shapes</h1>
      <p className="lead">Take any flat shape, and join all its points to one point above it. That is a pyramid.</p>
      <Objectives items={['describe a pyramid by its base and its apex', 'find the volume for any base', 'see why one third appears again', 'find the surface area face by face']} />

      <p>
        The base may be a triangle, a square or any other closed shape. The point at the top is called the <b>apex</b>. The pyramids in Egypt have square bases. The Pyraminx, a puzzle related to Rubik’s Cube, has a triangular base. Some mountains look like pyramids too, such as Shivling in Uttarakhand.
      </p>

      <h2>Where does the one third come from?</h2>
      <ThreePyramids />
      <Callout kind="key" title="Volume of a pyramid">
        <M tex="V = \frac{1}{3} \times \text{area of base} \times \text{height}" />, for <b>every</b> base. The height is measured perpendicular to the base.
      </Callout>
      <PyramidLab />
      <Callout kind="think">
        Is a cone a pyramid?
        <Reveal>We may think of a cone as a pyramid with a circular base. With more and more sides, the polygon looks more and more like a circle. So it is no surprise that the volume formula is the same.</Reveal>
      </Callout>

      <h2>The surface area</h2>
      <p>We do not need a new formula. The faces are polygons, so we add up their areas. For a square pyramid: one square and four triangles.</p>
      <Callout kind="warn">
        The height of a triangular face is <b>not</b> the height of the pyramid. It is the slant height <M>s</M>. For a square base with side <M>a</M>: <M tex="s^2 = h^2 + \left(\frac{a}{2}\right)^2" />.
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch14-qc-4',
          text: 'A square pyramid has the base side 6 m and the height 4 m. Its apex lies above the centre of the base. Find its volume and its total surface area.',
          check: { kind: 'parts', parts: [{ type: 'text', label: 'Volume, in m³:', check: valueIs(48) }, { type: 'text', label: 'Total surface area, in m²:', check: valueIs(96) }] },
          hints: ['The area of the base is 36 m².', 'The slant height s satisfies s² = 4² + 3².'],
          steps: [<M key="1" tex="V = \frac{1}{3} \times 36 \times 4 = 48" />, <M key="2" tex="s = \sqrt{4^2 + 3^2} = 5" />, <span key="3">Each triangle has the area <M tex="\frac{1}{2} \times 6 \times 5 = 15" /> m².</span>, <M key="4" tex="36 + 4 \times 15 = 96" />],
        }}
      />
      <Callout kind="life" title="The Great Pyramid of Giza">
        Its base is a square with a side of about 230 m, and it was about 147 m high. So its volume was about <M tex="\frac{1}{3} \times 230^2 \times 147 \approx 26" /> lakh m³, built from more than 20 lakh blocks of stone.
      </Callout>
      <Callout kind="teacher">
        The book has nets of a triangular and a square pyramid at the end. Three congruent paper pyramids from the cube above also make a good puzzle: “Put them together to make a cube.” Textbook Section 14.4 has no exercise set, so use the quick check and the practice page.
      </Callout>
    </article>
  )
}
