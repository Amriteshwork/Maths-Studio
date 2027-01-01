/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch7-${set}-${i + 1}`)

export const ids = { ex71: list('ex71', 1), ex72: list('ex72', 6), ex73: list('ex73', 3), ex74: list('ex74', 2), end: list('end', 16) }
export const allIds = Object.values(ids).flat()
