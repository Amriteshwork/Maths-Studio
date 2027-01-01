import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { findChapter } from '../chapters'
import ChapterOverview from './ChapterOverview'

export default function ChapterPage() {
  const { grade: gs, chapter: cs, section: ss } = useParams()
  const { grade, chapter } = findChapter(gs, cs)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenu(false)
  }, [ss])

  if (!grade || !chapter) {
    return (
      <>
        <TopBar />
        <main className="content">
          <h1>Chapter not found</h1>
          <Link to="/">Back to home</Link>
        </main>
      </>
    )
  }

  const idx = chapter.sections.findIndex((s) => s.slug === ss)
  const section = idx >= 0 ? chapter.sections[idx] : null
  const base = `/${grade.slug}/${chapter.slug}`
  const prev = section ? (idx > 0 ? chapter.sections[idx - 1] : null) : null
  const next = section ? chapter.sections[idx + 1] : chapter.sections[0]
  const Comp = section?.component

  return (
    <>
      <TopBar
        onMenu={() => setMenu(!menu)}
        crumbs={
          <>
            <Link to="/">{grade.title}</Link> › <Link to={base}>Ch {chapter.num}: {chapter.title}</Link>
            {section && <> › {section.num}</>}
          </>
        }
      />
      <div className="shell">
        <nav className={`sidebar ${menu ? 'open' : ''}`}>
          <h4>
            Chapter {chapter.num} · {chapter.title}
          </h4>
          <NavLink end to={base} className="navlink">
            <span className="num">🏁</span> Chapter overview
          </NavLink>
          {chapter.sections.map((s) => (
            <NavLink key={s.slug} to={`${base}/${s.slug}`} className="navlink">
              <span className="num">{s.num}</span>
              <span>{s.title}</span>
            </NavLink>
          ))}
        </nav>
        <main className="content">
          {Comp ? (
            <Suspense fallback={<p className="muted">Loading lesson…</p>}>
              <Comp />
            </Suspense>
          ) : (
            <ChapterOverview chapter={chapter} base={base} />
          )}
          <div className="section-nav">
            {prev ? (
              <Link to={`${base}/${prev.slug}`}>
                <small>← Previous</small>
                {prev.num} {prev.title}
              </Link>
            ) : section ? (
              <Link to={base}>
                <small>← Back</small>Chapter overview
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`${base}/${next.slug}`} style={{ textAlign: 'right' }}>
                <small>Next →</small>
                {next.num} {next.title}
              </Link>
            )}
          </div>
        </main>
      </div>
    </>
  )
}
