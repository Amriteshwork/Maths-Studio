import { QuestionList } from '../../components/Question'
import { Callout } from '../../components/ui'
import { HowToType } from './HowToType'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions.
      </p>
      <Callout kind="key" title="Checklist for factorising">
        <ol style={{ margin: 0 }}>
          <li>Is there a common factor? Take it out first.</li>
          <li>2 terms: difference of squares, or sum or difference of cubes?</li>
          <li>3 terms: a perfect square? If not, split the middle term.</li>
          <li>4 terms: the cube of a sum? Or three cubes with −3abc?</li>
          <li>6 terms: the square of a sum of three?</li>
          <li>Multiply out to check.</li>
        </ol>
      </Callout>
      <HowToType />
      <QuestionList qs={exEnd} />
    </article>
  )
}
