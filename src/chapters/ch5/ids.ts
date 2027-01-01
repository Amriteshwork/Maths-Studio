/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch5-${set}-${i + 1}`)

export const ids = { ex51: list('ex51', 4), ex52: list('ex52', 2), ex53: list('ex53', 3), ex54: list('ex54', 3), ex55: list('ex55', 3), ex56: list('ex56', 3), end: list('end', 26) }
export const allIds = Object.values(ids).flat()
