/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch1-${set}-${i + 1}`)

export const ids = { ex11: list('ex11', 4), ex12: list('ex12', 4), end: list('end', 16) }
export const allIds = Object.values(ids).flat()
