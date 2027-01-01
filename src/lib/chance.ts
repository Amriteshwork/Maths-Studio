import { add, mul, rat, type Rat } from './rational'

/** One branch of a tree diagram: an outcome of this step, its probability, and the next step. */
export interface Twig {
  name: string
  p: Rat
  next?: Twig[]
}
export interface Path {
  names: string[]
  p: Rat
}
export type Bag = Record<string, number>

/** All paths from the root to a leaf, with the product of the probabilities. */
export const paths = (t: Twig[]): Path[] =>
  t.flatMap((b) => (b.next?.length ? paths(b.next).map((q) => ({ names: [b.name, ...q.names], p: mul(b.p, q.p) })) : [{ names: [b.name], p: rat(...b.p) }]))

/** The probability of an event: the sum over its paths. */
export const chance = (t: Twig[], on: (names: string[]) => boolean): Rat => paths(t).filter((q) => on(q.names)).reduce<Rat>((s, q) => add(s, q.p), [0, 1])

/** Draw from a bag several times. The probabilities are kept unreduced, as on a drawn tree. */
export function draws(bag: Bag, times: number, putBack: boolean): Twig[] {
  if (times === 0) return []
  const all = Object.values(bag).reduce((a, b) => a + b, 0)
  return Object.entries(bag)
    .filter(([, n]) => n > 0)
    .map(([name, n]) => ({ name, p: [n, all], next: draws(putBack ? bag : { ...bag, [name]: n - 1 }, times - 1, putBack) }))
}

/** One experiment after the other; the later one does not depend on the earlier one. */
export const oneEach = (first: Bag, second: Bag): Twig[] => draws(first, 1, true).map((b) => ({ ...b, next: draws(second, 1, true) }))
