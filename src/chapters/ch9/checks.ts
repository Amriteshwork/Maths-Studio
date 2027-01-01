import { factorCount, isPrime, isSquare } from './maths'

type Result = { ok: boolean; msg?: string }

/** Read one or more numbers: "12", "2, 8", "(3, -3)", "2 and 8". */
function readNumbers(raw: string): number[] | null {
  const parts = raw
    .replace(/[−–]/g, '-')
    .replace(/[()]/g, ' ')
    .split(/,|\s+and\s+|\s+/i)
    .filter(Boolean)
  const ns = parts.map(Number)
  return ns.length && ns.every((n) => Number.isFinite(n)) ? ns : null
}

const no = (msg: string): Result => ({ ok: false, msg })
const yes: Result = { ok: true }
const positive = (n: number) => Number.isInteger(n) && n > 0

/** A positive integer n for which the "if" part is true but the "then" part is false. */
export function counterN(ifPart: (n: number) => boolean, thenPart: (n: number) => boolean, ifText: string, thenText: string) {
  return (raw: string): Result => {
    const ns = readNumbers(raw)
    if (!ns || ns.length !== 1 || !positive(ns[0]) || ns[0] > 1e9) return no('Type one positive whole number as the counterexample.')
    const n = ns[0]
    if (!ifPart(n)) return no(`${n} is not a counterexample, because the "if" part must be true: it must be that ${ifText}.`)
    if (thenPart(n)) return no(`For ${n} both parts are true, so it agrees with the statement. We need a number for which it is false that ${thenText}.`)
    return yes
  }
}

/** Two numbers a, b whose product is a square although they are not both squares. */
export function squareProduct(raw: string): Result {
  const ns = readNumbers(raw)
  if (!ns || ns.length !== 2 || !ns.every(positive)) return no('Type two positive whole numbers, like 3, 5.')
  const [a, b] = ns
  if (!isSquare(a * b)) return no(`${a} × ${b} = ${a * b} is not a perfect square, so the "if" part is false.`)
  if (isSquare(a) && isSquare(b)) return no(`${a} and ${b} are both perfect squares, so they agree with the statement.`)
  return yes
}

/** Two different numbers with equal squares. */
export function equalSquares(raw: string): Result {
  const ns = readNumbers(raw)
  if (!ns || ns.length !== 2) return no('Type two numbers x, y.')
  const [x, y] = ns
  if (Math.abs(x * x - y * y) > 1e-9) return no('The squares of those numbers are not equal, so the "if" part is false.')
  if (x === y) return no('Those numbers are equal, so they agree with the statement.')
  return yes
}

/** n for which a formula that "always gives primes" fails. */
export function notPrimeAt(f: (n: number) => number, ok: (n: number) => boolean = () => true, need = '') {
  return (raw: string): Result => {
    const ns = readNumbers(raw)
    if (!ns || ns.length !== 1 || !Number.isInteger(ns[0]) || ns[0] < 0) return no('Type one whole number for n.')
    const n = ns[0]
    if (!ok(n)) return no(`n = ${n} does not fit: ${need}.`)
    const v = f(n)
    if (v > 1e12) return no('That may work, but look for a smaller n that you can check by hand.')
    return isPrime(v) ? no(`n = ${n} gives ${v}, which is prime. Try another n.`) : yes
  }
}

export const hasFourFactorsNotPQ = counterN(
  (n) => factorCount(n) === 4,
  (n) => {
    // with 4 factors, n is either p·q or p³
    const c = Math.round(Math.cbrt(n))
    return c ** 3 !== n
  },
  'n has exactly 4 divisors',
  'n is a product of two unequal primes',
)
