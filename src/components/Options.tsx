/** A row of buttons; one of them is chosen. */
export function Options<T extends string>({ all, on, set, label }: { all: readonly T[]; on: T; set: (v: T) => void; label: string }) {
  return (
    <div className="row" role="group" aria-label={label}>
      {all.map((k) => (
        <button key={k} className={`btn small ${k === on ? 'on' : ''}`} aria-pressed={k === on} onClick={() => set(k)}>
          {k}
        </button>
      ))}
    </div>
  )
}
