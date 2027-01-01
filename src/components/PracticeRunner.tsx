import { useState } from 'react'
import { pick } from '../lib/math'
import { Question, type QuestionData } from './Question'
import { Callout } from './ui'

export function PracticeRunner<T extends string>({
  topics: all,
  first,
  generate,
}: {
  topics: { id: T; label: string }[]
  /** Topic of the first question, also used when no topic is selected. */
  first: T
  generate: (topic: T) => QuestionData
}) {
  const [topics, setTopics] = useState<Set<T>>(new Set(all.map((t) => t.id)))
  const [q, setQ] = useState<QuestionData>(() => generate(first))
  const [stats, setStats] = useState({ solved: 0, firstTry: 0, streak: 0 })

  function next() {
    const list = [...topics]
    setQ(generate(list.length ? pick(list) : first))
  }

  return (
    <article>
      <span className="pill">Practice</span>
      <h1>Unlimited practice</h1>
      <p className="lead">A fresh question every time, with hints and full solutions. Keep going until it feels easy!</p>
      <div className="card">
        <b>Choose topics:</b>
        <div className="row" style={{ marginTop: 8 }}>
          {all.map((t) => (
            <button
              key={t.id}
              className={`btn small ${topics.has(t.id) ? 'on' : ''}`}
              onClick={() => {
                const n = new Set(topics)
                if (n.has(t.id)) n.delete(t.id)
                else n.add(t.id)
                setTopics(n)
              }}
            >
              {topics.has(t.id) ? '✓ ' : ''}
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="row">
        <span className="pill good">Solved: {stats.solved}</span>
        <span className="pill">First try: {stats.firstTry}</span>
        <span className="pill warn">🔥 Streak: {stats.streak}</span>
      </div>
      <Question
        key={q.id}
        q={q}
        onSolved={(firstTry) => setStats((s) => ({ solved: s.solved + 1, firstTry: s.firstTry + (firstTry ? 1 : 0), streak: firstTry ? s.streak + 1 : 0 }))}
      />
      <button className="btn primary" onClick={next}>
        New question →
      </button>
      <Callout kind="teacher">
        Useful for quick revision at the start of a lesson or as homework. On the projector, generate a question, give the class one minute, then reveal the
        solution step by step.
      </Callout>
    </article>
  )
}
