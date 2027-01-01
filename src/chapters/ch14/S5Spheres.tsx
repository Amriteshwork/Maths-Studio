import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { HemisphereFig, MapStrips, SphereFig } from './figures'
import { ex144 } from './questions'
import { GrowSphere, HatBox, SphereSlices } from './Widgets'

export default function S5Spheres() {
  return (
    <article>
      <span className="pill">Section 14.5</span>
      <h1>Spheres and hemispheres</h1>
      <p className="lead">The ball is the most perfect solid of all. Archimedes found its two formulas more than 2200 years ago.</p>
      <Objectives items={['define a sphere', 'use 4πr² for the surface and 4πr³/3 for the volume', 'understand where the two formulas come from', 'find surfaces and volumes of hemispheres']} />

      <div className="grid2">
        <SphereFig size={240} />
        <p>
          A <b>sphere</b> is the collection of all points in space that have the same distance <M>r</M> from one point O, the centre. A circle is the same thing in a plane. If you spin a circle about a diameter, you see a sphere.
        </p>
      </div>

      <h2>The surface area</h2>
      <Callout kind="first" title="From first principles: peel it or wind it">
        We cannot roll out a ball without tearing it. But we can compare. Wind a string around a ball until the ball is covered. Then fill circles of the same radius with this string. It fills exactly <b>four</b> circles!
      </Callout>
      <HatBox />
      <Callout kind="key" title="Surface area of a sphere">
        <M tex="A = 4\pi r^2" />: four times the circle with the same radius.
      </Callout>

      <h2>World maps</h2>
      <p>The result of Archimedes is useful for maps. Put a cylinder around the globe, project every point sideways to it, and unroll the cylinder.</p>
      <div className="grid2">
        <MapStrips />
        <div>
          <p>
            On the first map every country has its <b>correct area</b>. But near the poles, the shapes are pressed flat.
          </p>
          <p>
            The textbook shows the second map, in Fig. 14.13. Its lines of latitude are evenly spaced. It is easy to use, but near the poles the areas are much too large.
          </p>
        </div>
      </div>

      <h2>The volume</h2>
      <SphereSlices />
      <Callout kind="key" title="Volume of a sphere">
        <M tex="V = \frac{4}{3}\pi r^3" />
      </Callout>
      <Callout kind="think">
        What does <M tex="V = \frac{1}{3} \times 4\pi r^2 \times r" /> remind you of?
        <Reveal>It is one third × surface × radius, just like a pyramid. Join every tiny piece of the surface to the centre. Then the ball is made of very many thin pyramids, all with the height r.</Reveal>
      </Callout>

      <h2>Hemisphere</h2>
      <div className="grid2">
        <HemisphereFig size={260} />
        <Callout kind="key" title="Half a sphere">
          <ul style={{ margin: 0 }}>
            <li>
              Curved surface: <M tex="2\pi r^2" />
            </li>
            <li>
              With the flat circle: <M tex="3\pi r^2" />
            </li>
            <li>
              Volume: <M tex="\frac{2}{3}\pi r^3" />
            </li>
          </ul>
        </Callout>
      </div>
      <Callout kind="warn">
        A bowl or a dome is open: only <M tex="2\pi r^2" />. A solid half-ball also has a flat circle: <M tex="3\pi r^2" />. It is <b>not</b> simply half of <M tex="4\pi r^2" />.
      </Callout>

      <h2>Growing spheres</h2>
      <GrowSphere />
      <Callout kind="life">
        A large orange with twice the diameter has 8 times the fruit, but only 4 times the peel. So large oranges give you more juice for your money, if the price is by piece.
      </Callout>
      <Callout kind="teacher">
        With an orange: draw four circles around its widest part, peel it, and let students fill the circles with the peel. It takes ten minutes, and nobody forgets the number 4.
      </Callout>

      <h2>Exercise Set 14.4</h2>
      <QuestionList qs={ex144} />
    </article>
  )
}
