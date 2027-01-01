export interface AlgoText {
  title: string
  lines: string[]
}

export const ADD: AlgoText = {
  title: 'Algorithm to add two numbers',
  lines: [
    '1. Write the numbers one below the other, with the digits aligned from right to left.',
    '2. Add the rightmost digits.',
    '- If the sum is less than 10, write the sum below. Set carry to 0.',
    '- If the sum is 10 or more, write its units digit below. Set carry to 1.',
    '3. Move to the next column on the left. Add the two digits and the carry.',
    '- If the sum is less than 10, write the sum below. Set carry to 0.',
    '- If the sum is 10 or more, write its units digit below. Set carry to 1.',
    '4. Repeat Step 3 until there are no more digits on the left.',
    '5. If carry is 1, write 1 to the left of the bottom row.',
  ],
}

export const DIVISORS: AlgoText = {
  title: 'divisors(n)',
  lines: ['1. Start with an empty list-of-divisors.', '2. For each number j in the sequence 1, 2, 3, …, n', '- if j divides n, add j to the list-of-divisors.'],
}

export const GCD_LISTS: AlgoText = {
  title: 'gcd(m, n), first version',
  lines: [
    '1. Let divisors-of-m be the list divisors(m).',
    '2. Let divisors-of-n be the list divisors(n).',
    '3. Start with an empty list common-divisors.',
    '4. For each number x in the list divisors-of-m',
    '- if x also appears in divisors-of-n, add x to common-divisors.',
    '5. Report the rightmost element of common-divisors as gcd(m, n).',
  ],
}

export const GCD_SCAN: AlgoText = {
  title: 'gcd(m, n), without lists',
  lines: ['1. Set most-recent-common-divisor to 1.', '2. For each k from 2 to min(m, n)', '- if k divides both m and n, set most-recent-common-divisor to k.', '3. Report most-recent-common-divisor as gcd(m, n).'],
}

export const GCD_BACK: AlgoText = {
  title: 'gcd(m, n), scanning backwards',
  lines: ['1. For each k from min(m, n) down to 1', '- if k divides both m and n, report k as gcd(m, n) and stop.'],
}

export const EUCLID: AlgoText = {
  title: 'Euclid’s algorithm for gcd(m, n)',
  lines: ['1. If m < n, reverse the numbers and compute gcd(n, m).', '2. If n = 0, report the answer as m.', '3. Otherwise, reduce the problem to computing gcd(n, m − n).'],
}

export const ARYABHATA: AlgoText = {
  title: 'Āryabhaṭa’s division algorithm for gcd(m, n)',
  lines: ['1. If m < n, reverse the numbers and compute gcd(n, m).', '2. If n = 0, report the answer as m.', '3. Otherwise, reduce the problem to computing gcd(n, m mod n).'],
}

export const NOT_IN: AlgoText = {
  title: 'not-in(List 1, List 2)',
  lines: ['1. Start with an empty list only-in-first.', '2. For each number x in List 1', '- if x does not appear in List 2, add x to only-in-first.', '3. Report only-in-first.'],
}

export const LCM: AlgoText = {
  title: 'lcm(m, n)',
  lines: ['1. Set candidate to m.', '2. If n divides candidate, report candidate as lcm(m, n) and stop.', '3. Otherwise, add m to candidate and go back to Step 2.'],
}

export const PRIME: AlgoText = {
  title: 'prime(n)',
  lines: ['1. Let L be the list divisors(n).', '2. If L has exactly two elements, report “n is prime”.', '3. Otherwise, report “n is not prime”.'],
}

export const PRIME_DIVISORS: AlgoText = {
  title: 'primedivisors(n)',
  lines: ['1. Let L be the list divisors(n).', '2. Start with an empty list prime-list.', '3. For each number x in L', '- if prime(x) reports “prime”, add x to prime-list.', '4. Report prime-list.'],
}

export const FACTORISE: AlgoText = {
  title: 'factorise(n)',
  lines: [
    '1. Start with an empty list factors. Set f to 2.',
    '2. If n = 1, report factors and stop.',
    '3. If f divides n, add f to factors and replace n by n ÷ f.',
    '- Otherwise, increase f by 1.',
    '4. Go back to Step 2.',
  ],
}

export const GCD_PRIMES: AlgoText = {
  title: 'gcd from prime factorisations',
  lines: ['1. Set answer to 1.', '2. For each prime p that appears in both factorisations', '- multiply answer by p raised to the smaller of its two powers.', '3. Report answer.'],
}
