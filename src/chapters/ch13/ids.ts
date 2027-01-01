/** Ids of the tracked questions, kept apart from the questions so the home page stays light. */
const list = (set: string, n: number) => Array.from({ length: n }, (_, i) => `ch13-${set}-${i + 1}`)

export const ids = { ex131: list('ex131', 3), ex132: list('ex132', 7), ex133: list('ex133', 4), ex134: list('ex134', 3), ex135: list('ex135', 9), end: list('end', 16) }
export const allIds = Object.values(ids).flat()
