import { Fig } from '../../../components/Fig'
import type { Pt } from '../../../lib/geo'
import { bisectorPoints, triangleFromAngles } from '../maths'

/** Isosceles set-up: equal angles at B and C, with the altitude AD. */
export function AltitudeFigure({ stage = 3 }: { stage?: number }) {
  const { pts } = triangleFromAngles(58, 58)
  const D: Pt = [pts.A[0], 0]
  const sides = stage >= 3 ? 'var(--c3)' : undefined
  return (
    <Fig
      title="Triangle ABC with equal angles at B and C and altitude AD"
      pts={stage >= 1 ? { ...pts, D } : pts}
      fill={['A', 'B', 'C']}
      segs={[
        { from: 'A', to: 'B', color: sides, width: stage >= 3 ? 4 : 2.5 },
        { from: 'A', to: 'C', color: sides, width: stage >= 3 ? 4 : 2.5 },
        { from: 'B', to: 'C' },
        ...(stage >= 1 ? [{ from: 'A', to: 'D', color: 'var(--c1)', dash: true }] : []),
      ]}
      arcs={[
        { at: 'B', p: 'A', q: 'C' },
        { at: 'C', p: 'A', q: 'B' },
      ]}
      rights={stage >= 1 ? [{ at: 'D', p: 'A', q: 'C' }] : []}
    />
  )
}

/** Fig. 9.1: the bisectors from B and C, meeting at I. */
export function IncentreFigure({ B, C }: { B: number; C: number }) {
  const { pts } = bisectorPoints(B, C)
  return (
    <Fig
      title={`Triangle with angle B ${B} degrees and angle C ${C} degrees, and its angle bisectors BE and CF meeting at I`}
      pts={pts}
      fill={['A', 'B', 'C']}
      segs={[
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'C', to: 'A' },
        { from: 'B', to: 'I', color: '#94a3b8' },
        { from: 'C', to: 'I', color: '#94a3b8' },
        { from: 'I', to: 'E', color: 'var(--c2)', width: 4 },
        { from: 'I', to: 'F', color: 'var(--c1)', width: 4 },
      ]}
      h={280}
    />
  )
}

/** The counterexample of Question 3: angles 60, 80, 40, with perpendiculars IM and IN. */
export function IncentreProofFigure() {
  const { pts } = bisectorPoints(80, 40)
  const foot = (p: Pt, a: Pt, b: Pt): Pt => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
    const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
    return [a[0] + t * dx, a[1] + t * dy]
  }
  const all = { ...pts, M: foot(pts.I, pts.A, pts.C), N: foot(pts.I, pts.A, pts.B) }
  return (
    <Fig
      title="Triangle with angles 60, 80 and 40 degrees and perpendiculars from I to AC and AB"
      pts={all}
      fill={['A', 'B', 'C']}
      segs={[
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'C', to: 'A' },
        { from: 'B', to: 'I', color: '#94a3b8' },
        { from: 'C', to: 'I', color: '#94a3b8' },
        { from: 'I', to: 'E', color: 'var(--c2)', width: 4 },
        { from: 'I', to: 'F', color: 'var(--c1)', width: 4 },
        { from: 'I', to: 'M', color: 'var(--c3)', dash: true },
        { from: 'I', to: 'N', color: 'var(--c3)', dash: true },
      ]}
      rights={[
        { at: 'M', p: 'I', q: 'A' },
        { at: 'N', p: 'I', q: 'A' },
      ]}
      w={480}
      h={400}
    />
  )
}

/** Two lines cut by a transversal, with corresponding angles marked. */
export function CorrespondingFigure({ meet }: { meet?: boolean }) {
  const pts: Record<string, Pt> = meet
    ? { P: [2.5, 3], Q: [1, 0], R: [9, 0], T: [3.5, 5] }
    : { P: [3.5, 3], Q: [2, 0], T: [4.5, 5], U: [1.2, -1.6], a: [0, 3], b: [8, 3], c: [0, 0], d: [8, 0] }
  return meet ? (
    <Fig
      title="Lines through P and Q meeting at R"
      pts={pts}
      segs={[
        { from: 'P', to: 'R' },
        { from: 'Q', to: 'R' },
        { from: 'Q', to: 'T', color: 'var(--c1)' },
      ]}
      arcs={[
        { at: 'P', p: 'T', q: 'R' },
        { at: 'Q', p: 'T', q: 'R' },
      ]}
    />
  ) : (
    <Fig
      title="Two parallel lines cut by a transversal at P and Q, with corresponding angles marked"
      pts={pts}
      hide={['T', 'U', 'a', 'b', 'c', 'd']}
      segs={[
        { from: 'a', to: 'b' },
        { from: 'c', to: 'd' },
        { from: 'U', to: 'T', color: 'var(--c1)' },
      ]}
      arcs={[
        { at: 'P', p: 'T', q: 'b' },
        { at: 'Q', p: 'T', q: 'd' },
      ]}
    />
  )
}

/** Triangle with base 6 and height 4; the top vertex is `apex` along the base. */
export function AreaTriangle({ apex }: { apex: number }) {
  return (
    <Fig
      title={`Triangle with base 6 and height 4, sides ${Math.hypot(apex, 4).toFixed(1)} and ${Math.hypot(6 - apex, 4).toFixed(1)}`}
      pts={{ B: [0, 0], C: [6, 0], A: [apex, 4], D: [apex, 0] }}
      hide={['D']}
      fill={['A', 'B', 'C']}
      segs={[
        { from: 'A', to: 'D', color: '#94a3b8', dash: true },
        { from: 'A', to: 'B', label: Math.hypot(apex, 4).toFixed(1) },
        { from: 'A', to: 'C', label: Math.hypot(6 - apex, 4).toFixed(1) },
        { from: 'B', to: 'C', label: '6' },
      ]}
    />
  )
}

/** The two triangles used to prove the converse of the Baudhāyana–Pythagoras theorem. */
export function PythagorasPair({ stage = 4 }: { stage?: number }) {
  const ang = stage >= 4 ? Math.PI / 2 : (78 * Math.PI) / 180
  return (
    <div className="grid2" style={{ gap: 10 }}>
      <Fig
        title="Triangle ABC with sides a, b, c"
        pts={{ C: [0, 0], A: [4, 0], B: [3 * Math.cos(ang), 3 * Math.sin(ang)] }}
        fill={['A', 'B', 'C']}
        segs={[
          { from: 'B', to: 'C', label: 'a', color: 'var(--c1)' },
          { from: 'C', to: 'A', label: 'b', color: 'var(--c3)' },
          { from: 'A', to: 'B', label: 'c', color: 'var(--c2)' },
        ]}
        rights={stage >= 4 ? [{ at: 'C', p: 'A', q: 'B' }] : []}
      />
      {stage >= 1 && (
        <Fig
          title="Right triangle XYZ with perpendicular sides a and b"
          pts={{ Z: [0, 0], X: [4, 0], Y: [0, 3] }}
          fill={['X', 'Y', 'Z']}
          segs={[
            { from: 'Y', to: 'Z', label: 'a', color: 'var(--c1)' },
            { from: 'Z', to: 'X', label: 'b', color: 'var(--c3)' },
            { from: 'X', to: 'Y', label: stage >= 2 ? 'c' : '?', color: 'var(--c2)' },
          ]}
          rights={[{ at: 'Z', p: 'X', q: 'Y' }]}
        />
      )}
    </div>
  )
}
