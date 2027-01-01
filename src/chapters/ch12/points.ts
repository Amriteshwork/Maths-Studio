import type { Pt } from '../../lib/geo'

/** Points used again and again: a parallelogram, a triangle with its midpoints, and a general 4-gon. */
export const PG: Record<string, Pt> = { A: [1, 3], B: [6, 3], C: [5, 0], D: [0, 0] }
export const PGE: Record<string, Pt> = { ...PG, E: [3, 1.5] }
export const TRI: Record<string, Pt> = { A: [2, 4], B: [0, 0], C: [6, 0] }
export const MIDS: Record<string, Pt> = { ...TRI, P: [1, 2], Q: [4, 2], R: [3, 0] }
export const QUAD: Record<string, Pt> = { A: [1, 4], B: [6, 5], C: [7, 0], D: [0, 1] }

export const TRI_SIDES = 'AB BC CA'
export const QUAD_SIDES = 'AB BC CD DA'

/** Six of the seven figures of Fig. 12.2, for the sorting game. */
export const SHAPES: { name: string; pts: Record<string, Pt>; lines: string }[] = [
  { name: 'ABCD', pts: { A: [0.3, 2], B: [3, 2.6], C: [1.6, 0], D: [0, 0] }, lines: 'AB BC CD DA' },
  { name: 'NOPE', pts: { N: [1, 1.6], O: [4, 0], P: [2.2, 0], E: [0, 0] }, lines: 'NO OP PE EN' },
  { name: 'SILY', pts: { S: [0, 0], I: [0.8, 1.8], L: [1.8, 0], Y: [3.6, 0] }, lines: 'SI IL LY YS' },
  { name: 'DART', pts: { D: [1, 1.6], A: [0, 2.6], R: [3.2, 2.5], T: [0.4, 0] }, lines: 'DA AR RT TD' },
  { name: 'CUTS', pts: { C: [0, 2], U: [2, 2.5], T: [0.4, 0], S: [2.6, 1.4] }, lines: 'CU UT TS SC' },
  { name: 'OPENS', pts: { O: [0.6, 1.3], P: [0, 0], E: [2, 0], N: [3.2, 1.2], S: [2.2, 2.6] }, lines: 'OP PE EN NS' },
]
