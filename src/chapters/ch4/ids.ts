/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch4-${set}-${i + 1}`)

export const ids = { ex41: list('ex41', 2), ex42: list('ex42', 2), ex43: list('ex43', 4), ex44: list('ex44', 3), ex45: list('ex45', 1), end: list('end', 13) }
export const allIds = Object.values(ids).flat()
