import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { grades } from '../chapters'
import { useSolved } from '../lib/progress'

export default function Home() {
  const solved = useSolved()
  return (
    <>
      <TopBar />
      <main className="content" style={{ margin: '0 auto' }}>
        <div className="hero">
          <h1>Maths Studio</h1>
          <p>
            Interactive mathematics for the classroom. Every idea starts from first principles and comes with animations, graphs,
            real-life examples and step-by-step practice, so every student can follow along and solve the problems.
          </p>
          <svg viewBox="0 0 200 120" width="220" style={{ position: 'absolute', right: 24, bottom: 10, opacity: 0.35 }} aria-hidden>
            <path d="M10 110 L190 10" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
            <path d="M10 60 H190 M100 5 V115" stroke="#fff" strokeWidth="2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={28 + i * 36} cy={100 - i * 20} r="6" fill="#fff" />
            ))}
          </svg>
        </div>

        {grades.map((g) => (
          <section key={g.slug}>
            <h2>{g.title}</h2>
            <div className="chapter-grid">
              {g.chapters.map((c) => {
                const done = c.questionIds.filter((id) => solved.has(id)).length
                const pct = c.questionIds.length ? Math.round((100 * done) / c.questionIds.length) : 0
                return (
                  <Link key={c.slug} to={`/${g.slug}/${c.slug}`} className="chapter-card">
                    <div className="chno">Chapter {c.num}</div>
                    <h3>{c.title}</h3>
                    <div className="muted small">{c.blurb}</div>
                    <div className="progress" title={`${done} of ${c.questionIds.length} questions solved`}>
                      <div style={{ width: pct + '%' }} />
                    </div>
                    <div className="small muted" style={{ marginTop: 4 }}>
                      {done} / {c.questionIds.length} questions solved
                    </div>
                  </Link>
                )
              })}
              <div className="chapter-card soon">
                <div className="chno">More chapters</div>
                <h3>Coming soon</h3>
                <div className="muted small">New chapters slot into the same lesson format as they are added.</div>
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  )
}
