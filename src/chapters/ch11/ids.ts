/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch11-${set}-${i + 1}`)

export const ids = { ex111: list('ex111', 5), ex112: list('ex112', 3), ex113: list('ex113', 2), end: list('end', 5) }
export const allIds = Object.values(ids).flat()
