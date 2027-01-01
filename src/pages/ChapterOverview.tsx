import { Link } from 'react-router-dom'
import type { Chapter } from '../chapters/types'
import { resetProgress, useSolved } from '../lib/progress'

export default function ChapterOverview({ chapter, base }: { chapter: Chapter; base: string }) {
  const solved = useSolved()
  const done = chapter.questionIds.filter((id) => solved.has(id)).length
  return (
    <div>
      <div className="chno pill">Chapter {chapter.num}</div>
      <h1 style={{ marginTop: 10 }}>{chapter.title}</h1>
      <p className="lead">{chapter.blurb}</p>

      <div className="card">
        <b>Your progress:</b> {done} of {chapter.questionIds.length} questions solved
        <div className="progress">
          <div style={{ width: `${(100 * done) / Math.max(1, chapter.questionIds.length)}%` }} />
        </div>
        {done > 0 && (
          <button
            className="btn small ghost"
            style={{ marginTop: 8 }}
            onClick={() => confirm('Clear the saved progress for this chapter on this device?') && resetProgress(`ch${chapter.num}-`)}
          >
            Reset progress
          </button>
        )}
      </div>

      <h2>The journey</h2>
      <div style={{ display: 'grid', gap: 10 }}>
        {chapter.sections.map((s, i) => (
          <Link key={s.slug} to={`${base}/${s.slug}`} className="card" style={{ margin: 0, textDecoration: 'none', color: 'inherit', display: 'flex', gap: 16, alignItems: 'center' }}>
            <span
              style={{
                flex: 'none',
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                background: 'var(--brand-soft)',
                color: 'var(--brand)',
                fontWeight: 800,
              }}
            >
              {i + 1}
            </span>
            <span>
              <span className="muted small">{s.num}</span>
              <br />
              <b>{s.title}</b>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
