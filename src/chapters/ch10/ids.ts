/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch10-${set}-${i + 1}`)

export const ids = { ex101: list('ex101', 5), ex102: list('ex102', 1), ex103: list('ex103', 8), ex104: list('ex104', 2), ex105: list('ex105', 1), end: list('end', 16) }
export const allIds = Object.values(ids).flat()
