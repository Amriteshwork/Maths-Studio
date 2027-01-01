/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch14-${set}-${i + 1}`)

export const ids = { ex141: list('ex141', 8), ex142: list('ex142', 5), ex143: list('ex143', 9), ex144: list('ex144', 8), end: list('end', 22) }
export const allIds = Object.values(ids).flat()
