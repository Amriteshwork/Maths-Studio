/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch3-${set}-${i + 1}`)

export const ids = { ex31: list('ex31', 4), ex32: list('ex32', 4), ex33: list('ex33', 8), ex34: list('ex34', 6), ex35: list('ex35', 5), end: list('end', 16) }
export const allIds = Object.values(ids).flat()
