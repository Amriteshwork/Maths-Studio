/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch8-${set}-${i + 1}`)

export const ids = { text: list('text', 9), ex81: list('ex81', 6), ex82: list('ex82', 7), ex83: list('ex83', 7), end: list('end', 15) }
export const allIds = Object.values(ids).flat()
