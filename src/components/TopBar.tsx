import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

function usePersistentFlag(key: string, initial: boolean): [boolean, (v: boolean) => void] {
  const [v, setV] = useState<boolean>(() => {
    const s = localStorage.getItem(key)
    return s === null ? initial : s === '1'
  })
  return [
    v,
    (nv: boolean) => {
      localStorage.setItem(key, nv ? '1' : '0')
      setV(nv)
    },
  ]
}

export function TopBar({ crumbs, onMenu }: { crumbs?: ReactNode; onMenu?: () => void }) {
  const [present, setPresent] = usePersistentFlag('ms-present', false)
  const [teacher, setTeacher] = usePersistentFlag('ms-teacher', true)

  useEffect(() => {
    document.documentElement.classList.toggle('present', present)
  }, [present])
  useEffect(() => {
    document.documentElement.classList.toggle('hidden-teacher', !teacher)
  }, [teacher])

  return (
    <header className="topbar">
      {onMenu && (
        <button className="btn small menu-btn" onClick={onMenu} aria-label="Open menu">
          ☰
        </button>
      )}
      <Link to="/" className="brand">
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
        Maths Studio
      </Link>
      <div className="crumbs">{crumbs}</div>
      <div className="spacer" />
      <label className="toggle" title="Show or hide notes meant for the teacher">
        <input type="checkbox" checked={teacher} onChange={(e) => setTeacher(e.target.checked)} /> Teacher notes
      </label>
      <button className={`btn small present-btn ${present ? 'on' : ''}`} onClick={() => setPresent(!present)} title="Bigger text, no sidebar: for the classroom projector">
        📽️ {present ? 'Exit projector' : 'Projector mode'}
      </button>
    </header>
  )
}
