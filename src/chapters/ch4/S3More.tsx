import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { HowToType } from './HowToType'
import { ex43 } from './questions'
import { CutAndMove, QuickSquare, ThreeTermModel } from './Widgets'

export default function S3More() {
  return (
    <article>
      <span className="pill">Section 4.4</span>
      <h1>More identities</h1>
      <p className="lead">Three numbers in the bracket, and a trick from the year 750 for squares in your head.</p>
      <Objectives items={['expand (a + b + c)²', 'find the signs when you factorise six terms', 'explain a² − b² = (a + b)(a − b) with scissors', 'square numbers fast']} />

      <h2>The square of three terms</h2>
      <Callout kind="first" title="From first principles: make it a known problem">
        We know how to square two terms. So we put b + c together and call it d.
        <M block tex="(a + d)^2 = a^2 + 2ad + d^2" />
        <M block tex="= a^2 + 2a(b + c) + (b + c)^2" />
        <M block tex="= a^2 + 2ab + 2ac + b^2 + 2bc + c^2" />
      </Callout>
      <ThreeTermModel />
      <Callout kind="key" title="Square of three terms">
        <M block tex="(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca" />
      </Callout>
      <p>An example: <M tex="119^2 = (100 + 10 + 9)^2" />. The squares give 10000 + 100 + 81. The double products give 2000 + 180 + 1800. Together: 14161.</p>

      <h2>Which sign belongs to which term?</h2>
      <p>Factorise <M tex="9a^2 + 4b^2 + c^2 - 12ab + 6ac - 4bc" />. The roots are 3a, 2b and c.</p>
      <ul>
        <li>The terms with ab and bc are negative. Both contain b. So b has another sign than a and c.</li>
        <li>The term with ac is positive. So a and c have the same sign.</li>
      </ul>
      <M block tex="(3a - 2b + c)^2" />
      <Callout kind="think">
        Is <M tex="(-3a + 2b - c)^2" /> also right?
        <Reveal>Yes. All signs are changed. Opposite numbers have the same square, as in <M tex="5^2 = (-5)^2" />.</Reveal>
      </Callout>

      <h2>The difference of two squares</h2>
      <CutAndMove />
      <Callout kind="key" title="Difference of squares">
        <M block tex="a^2 - b^2 = (a + b)(a - b)" />
        or <M tex="a^2 = (a + b)(a - b) + b^2" />
      </Callout>
      <QuickSquare />
      <Callout kind="life" title="From history">Śhrīdharāchārya, an Indian mathematician, gave this method around 750 CE: <M tex="55^2 = 60 \times 50 + 5^2 = 3025" />.</Callout>
      <Callout kind="warn"><M tex="a^2 + b^2" /> is not <M tex="(a + b)(a - b)" />. Only the <b>difference</b> of two squares has these factors.</Callout>
      <Callout kind="think">
        Why does the square of 65 end in 25, with 42 in front?
        <Reveal><M tex="65^2 = 70 \times 60 + 25" />. And <M tex="70 \times 60 = 7 \times 6 \times 100 = 4200" />. You find the general proof in the solutions.</Reveal>
      </Callout>
      <Callout kind="teacher">Question 4 is not an identity. One test with a = 1, b = c = 0 shows it. Discuss why one test is enough here, but not enough for a true identity.</Callout>

      <h2>Exercise Set 4.3</h2>
      <HowToType />
      <QuestionList qs={ex43} />
    </article>
  )
}
