import type { AlgoText } from './texts'

/** An algorithm in a box. Lines starting with "- " are indented. `active` lines are highlighted. */
export function Algo({ algo, active = [] }: { algo: AlgoText; active?: number[] }) {
  return (
    <div className="algo">
      <b>{algo.title}</b>
      {algo.lines.map((l, i) => (
        <div key={i} className={`${l.startsWith('- ') ? 'sub' : ''} ${active.includes(i) ? 'now' : ''}`}>
          {l}
        </div>
      ))}
    </div>
  )
}
