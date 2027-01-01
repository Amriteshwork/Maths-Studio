import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Doubling } from './figures'
import { exText } from './questions'
import { GPLab, RaceLab } from './Widgets'

export default function S6GP() {
  return (
    <article>
      <span className="pill">Section 8.6</span>
      <h1>Geometric progressions</h1>
      <p className="lead">Now we do not add the same number. We <b>multiply</b> by the same number.</p>
      <Objectives items={['recognise a geometric progression (GP)', 'use tₙ = arⁿ⁻¹', 'compare growing by adding with growing by multiplying']} />

      <h2>Doubling</h2>
      <Doubling />
      <p>3, 6, 12, 24, …. Each stage has two times as many squares as the stage before. The orange part is new, and it is as large as the whole stage before.</p>
      <Callout kind="first" title="From first principles: count the factors">
        3 → 3 × 2 → 3 × 2 × 2 → 3 × 2 × 2 × 2. The 4th term has 3 factors 2, because there are only 3 steps from the 1st to the 4th term. The nth term has <b>n − 1</b> factors 2.
      </Callout>
      <Callout kind="key" title="Geometric progression (GP)">
        In a GP, each term divided by the term before always gives the same number. It is called the <b>common ratio r</b>. The first term is <b>a</b>. Both must not be 0.
        <M block tex="a,\ ar,\ ar^2,\ ar^3,\ \dots" />
        <M block tex="t_n = ar^{n-1}" />
        Recursive: <M tex="t_1 = a,\ t_n = r \times t_{n-1}" /> for n ≥ 2
      </Callout>

      <h2>GP or not?</h2>
      <Table
        head={['sequence', 'ratios', 'GP?']}
        rows={[
          ['3, 6, 12, 24, …', '2, 2, 2', 'yes, r = 2'],
          ['1, 3, 9, 27, …', '3, 3, 3', 'yes, r = 3'],
          ['1, −1, 1, −1, …', '−1, −1, −1', 'yes, r = −1'],
          ['8, 4, 2, 1, …', '½, ½, ½', 'yes, r = ½'],
          ['2, 4, 6, 8, …', '2, 1.5, 1.33…', 'no, this is an AP'],
        ]}
      />
      <Callout kind="warn">“Ratio” means later term ÷ earlier term. For 8, 4, 2 it is 4 ÷ 8 = ½, and not 2.</Callout>
      <GPLab />
      <Callout kind="warn">Write the exponent in brackets when you type: 3·2^(n−1). And calculate the power first: 3 × 2⁴ is 3 × 16 = 48, and <b>not</b> 6⁴.</Callout>

      <h2>Adding against multiplying</h2>
      <RaceLab />
      <Callout kind="think">
        Can a sequence be an AP and a GP at the same time?
        <Reveal>Yes, but only if all terms are equal, like 5, 5, 5, …. Here d = 0 and r = 1. In every other GP the steps change their size.</Reveal>
      </Callout>
      <Callout kind="life">Bacteria double every hour. A message is sent to 5 friends, and each sends it to 5 others. Money in a bank grows by the same percentage each year. All of these are GPs.</Callout>
      <Callout kind="teacher">Fold a sheet of paper again and again, and count the layers: 1, 2, 4, 8, …. After 7 folds nobody can go on. The class <b>feels</b> how fast a GP grows.</Callout>

      <h2>Exercises from this section</h2>
      <QuestionList qs={exText.slice(7, 9)} />
    </article>
  )
}
