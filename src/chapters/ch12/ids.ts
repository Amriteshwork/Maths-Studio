/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch12-${set}-${i + 1}`)

export const ids = { ex121: list('ex121', 5), ex122: list('ex122', 4), ex123: list('ex123', 5), ex124: list('ex124', 2), end: list('end', 24) }
export const allIds = Object.values(ids).flat()
