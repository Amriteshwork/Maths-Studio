/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch6-${set}-${i + 1}`)

export const ids = { ex61: list('ex61', 8), ex62: list('ex62', 11), ex63: list('ex63', 10), end: list('end', 27) }
export const allIds = Object.values(ids).flat()
