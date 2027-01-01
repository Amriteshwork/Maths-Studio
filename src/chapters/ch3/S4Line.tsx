import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex34 } from './questions'
import { DensityZoom, DistanceLine, LocateFraction } from './Widgets'

export default function S4Line() {
  return (
    <article>
      <span className="pill">Sections 3.4.1 and 3.4.2</span>
      <h1>The number line and its density</h1>
      <p className="lead">Every rational number has its place on the line. And between two of them there is always room for more.</p>
      <Objectives items={['find a rational number on the number line', 'use the absolute value as a distance', 'find as many rational numbers between two numbers as you like']} />

      <h2>A place for each fraction</h2>
      <Callout kind="first" title="From first principles: equal steps">
        The integers stand at equal distances. To place <M tex="\frac{p}{q}" />, divide each unit into q equal steps. Then start at 0 and go p steps: to the right if p is positive, and to the left if p is negative.
      </Callout>
      <LocateFraction />
      <Callout kind="warn">Divide each <b>unit</b> into q parts, not the whole line. And <M tex="-\frac{7}{4}" /> lies to the <b>left</b> of −1, between −2 and −1.</Callout>

      <h2>Absolute value</h2>
      <p>The absolute value |x| is the distance of x from 0. So <M tex="\left|\frac{5}{3}\right| = \frac{5}{3}" /> and <M tex="\left|-\frac{5}{3}\right| = \frac{5}{3}" />. A distance is never negative.</p>
      <DistanceLine />

      <h2>Always another one</h2>
      <p>Which number comes directly after 1? For integers it is 2. And for rational numbers?</p>
      <DensityZoom />
      <Callout kind="key" title="Rational numbers are dense">
        If a and b are rational and a &lt; b, then <M tex="\frac{a + b}{2}" /> is rational and lies between them. We can repeat this for ever. So between two different rational numbers there are <b>infinitely many</b> others.
      </Callout>
      <Callout kind="think">
        Is there a smallest positive rational number?
        <Reveal>No. Take any positive rational number. Half of it is smaller, still positive, and still rational.</Reveal>
      </Callout>
      <h3>A fast way to find n numbers</h3>
      <p>Write both numbers with the same denominator, and make it large enough. Between <M tex="\frac{2}{5}" /> and <M tex="\frac{3}{5}" /> there seems to be no space. But <M tex="\frac{2}{5} = \frac{12}{30}" /> and <M tex="\frac{3}{5} = \frac{18}{30}" />. Now you see five numbers: <M tex="\frac{13}{30}, \frac{14}{30}, \frac{15}{30}, \frac{16}{30}, \frac{17}{30}" />.</p>
      <Callout kind="life">A ruler shows millimetres. A better instrument shows tenths of a millimetre, and a microscope shows even less. There is always a finer scale.</Callout>
      <Callout kind="teacher">Two students stand at 0 and 1 on a line on the floor. A third one stands in the middle and says the number. The next one goes between two neighbours, and so on. Soon there is no space for feet, but still for numbers.</Callout>

      <h2>Exercise Set 3.4</h2>
      <QuestionList qs={ex34} />
    </article>
  )
}
