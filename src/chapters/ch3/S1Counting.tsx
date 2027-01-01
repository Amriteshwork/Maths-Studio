import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex31 } from './questions'
import { IshangoBone, PebbleHerd } from './Widgets'

export default function S1Counting() {
  return (
    <article>
      <span className="pill">Section 3.1</span>
      <h1>The need to count</h1>
      <p className="lead">People counted long before they had words or signs for numbers. How is this possible?</p>
      <Objectives items={['explain counting as matching one thing with one thing', 'say what natural numbers are, and what “closed” means', 'tell what old bones show us about numbers']} />

      <h2>Counting without numbers</h2>
      <p>You are a herder, thousands of years ago. Your cows go into the forest every morning. In the evening you want to know if all of them are back. But there are no words for numbers yet.</p>
      <PebbleHerd />
      <Callout kind="first" title="From first principles: one-to-one correspondence">
        Two groups have the same size if we can match them one to one, and nothing is left over. This idea comes before all numbers. A number such as 9 is a name for what all groups of this size have in common.
      </Callout>
      <Callout kind="key" title="Natural numbers">
        <M tex="\mathbb{N} = \{1, 2, 3, 4, \dots\}" />. They are the numbers we use for counting. In this book they start at 1.
      </Callout>

      <h2>A history written in bone</h2>
      <p>The Lebombo bone from southern Africa is about 35,000 years old. It has 29 notches. Perhaps somebody counted the days from one new moon to the next. The Ishango bone is from about 20,000 BCE. One of its columns has groups of 11, 13, 17 and 19 notches.</p>
      <IshangoBone />
      <Callout kind="warn" title="A fact and a guess">The groups 11, 13, 17, 19 are prime numbers. This is a fact. But we do not know if the carver knew about primes. Read more under “Gaps filled” in the solutions.</Callout>

      <h2>Large numbers in India</h2>
      <p>The traders of Lothal and Harappa used standard weights. In Vedic times there were names for all powers of 10 up to 10¹², and later even up to 10⁵³. This led to the place value system that the whole world uses today.</p>
      <Table head={['Number', 'as a power of 10', 'Meaning']} rows={[['1000', <M key="a" tex="10^3" />, 'thousand'], ['1,00,000', <M key="b" tex="10^5" />, 'lakh'], ['1,00,00,000', <M key="c" tex="10^7" />, 'crore'], ['1 and 12 zeros', <M key="d" tex="10^{12}" />, 'parārdha']]} />

      <h2>Is the result still in the family?</h2>
      <p>If we add two natural numbers, we always get a natural number. We say: the natural numbers are <b>closed</b> under addition.</p>
      <Callout kind="think">
        Are the natural numbers closed under multiplication? And under division?
        <Reveal>Multiplication: yes. Division: no. For example, 7 ÷ 2 is not a natural number.</Reveal>
      </Callout>
      <Callout kind="life">Roll call in class, one plate for each guest, one seat for each ticket: we match one to one every day, often without counting.</Callout>
      <Callout kind="teacher">Give one group a bag of beans. Ask: “Are there as many beans as students in this room? Find out without saying a number.” Then ask what we gain from having names for numbers.</Callout>

      <h2>Exercise Set 3.1</h2>
      <QuestionList qs={ex31} />
    </article>
  )
}
