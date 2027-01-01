import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const combined: Proof[] = [
  {
    given: 'Groups with p, q, …, t values. Their averages are a, b, …, k.',
    prove: r`The average of all the values together is $\frac{ap + bq + \ldots + kt}{p + q + \ldots + t}$.`,
    rows: [
      ['The sum of the first group is ap, of the second bq, and so on', 'Average = sum ÷ number, so sum = average × number'],
      ['The sum of all the values is ap + bq + … + kt', 'Add the sums of the groups'],
      ['The number of all the values is p + q + … + t', 'Every value is in exactly one group'],
      ['The average is the sum divided by the number', 'Definition of the average'],
    ],
  },
]

export const averageOfAverages: Proof[] = [
  {
    given: 'Two groups with n and m values and the averages a and b.',
    prove: 'The combined average is (a + b) ÷ 2 if and only if n = m or a = b.',
    rows: [
      [r`The two numbers are equal exactly when $\frac{an + bm}{n + m} = \frac{a + b}{2}$`, 'Formula for the combined average'],
      ['2(an + bm) = (a + b)(n + m)', 'Multiply by 2(n + m), which is not 0'],
      ['2an + 2bm = an + am + bn + bm', 'Open the brackets'],
      ['an − am − bn + bm = 0', 'Bring everything to the left'],
      ['(a − b)(n − m) = 0', 'Factorise; multiply out to check'],
      ['a = b or n = m', 'A product is 0 exactly when a factor is 0'],
      ['All these steps can also be read backwards', 'Each line says the same as the line before'],
    ],
  },
]

export const between: Proof[] = [
  {
    given: 'Values x₁, …, xₙ with positive weights w₁, …, wₙ. Let s be the smallest and g the greatest value, and W the sum of the weights.',
    prove: 'The weighted mean lies between s and g.',
    rows: [
      ['s ≤ xᵢ ≤ g for every value', 's is the smallest and g the greatest'],
      ['s·wᵢ ≤ xᵢwᵢ ≤ g·wᵢ', 'Multiply by the positive number wᵢ'],
      ['s·W ≤ w₁x₁ + … + wₙxₙ ≤ g·W', 'Add all these inequalities'],
      [r`$s \leq \frac{w_1x_1 + \ldots + w_nx_n}{W} \leq g$`, 'Divide by the positive number W'],
    ],
  },
  {
    given: 'Two values a < b with positive weights n and m, and their weighted mean x.',
    prove: '(x − a) : (b − x) = m : n. So x is closer to the value with the larger weight.',
    rows: [
      [r`$x - a = \frac{an + bm - an - am}{n + m} = \frac{m(b - a)}{n + m}$`, 'Write a with the same denominator'],
      [r`$b - x = \frac{bn + bm - an - bm}{n + m} = \frac{n(b - a)}{n + m}$`, 'Write b with the same denominator'],
      ['(x − a) : (b − x) = m : n', 'Divide; the common factors cancel'],
      ['If n > m, then x − a < b − x: x is closer to a', 'a has the larger weight n'],
    ],
  },
]

export const scaledWeights: Proof[] = [
  {
    given: 'Values x₁, …, xₙ with weights w₁, …, wₙ, and a number k ≠ 0.',
    prove: 'The weights kw₁, …, kwₙ give the same weighted average. (For k = 2 the weights are doubled.)',
    rows: [
      [r`The new average is $\frac{kw_1x_1 + \ldots + kw_nx_n}{kw_1 + \ldots + kw_n}$`, 'Definition of the weighted average'],
      [r`$= \frac{k(w_1x_1 + \ldots + w_nx_n)}{k(w_1 + \ldots + w_n)}$`, 'Take out the common factor k'],
      [r`$= \frac{w_1x_1 + \ldots + w_nx_n}{w_1 + \ldots + w_n}$`, 'Cancel k, which is not 0'],
      ['This is the old average', 'Definition'],
    ],
  },
]

export const plusOne: Proof[] = [
  {
    given: 'Values x₁, …, xₙ with positive weights that add up to W. A is the weighted average and M the simple average. Each weight is increased by c > 0.',
    prove: 'The new average lies between A and M. It is equal to A only if A = M.',
    rows: [
      ['w₁x₁ + … + wₙxₙ = WA and x₁ + … + xₙ = nM', 'Definitions of A and M'],
      ['The new top is (w₁ + c)x₁ + … + (wₙ + c)xₙ = WA + cnM', 'Open the brackets, and use the line above'],
      ['The new bottom is W + cn', 'c is added n times'],
      [r`The new average is $\frac{W \cdot A + cn \cdot M}{W + cn}$`, 'Divide'],
      ['It is the weighted mean of A and M with the positive weights W and cn', 'Compare with the formula'],
      ['So it lies between A and M, and strictly between them if A ≠ M', 'A weighted mean with positive weights'],
    ],
  },
]

export const shares: Proof[] = [
  {
    given: 'The shares of cows, sheep and chickens are c, s and h percent, before and after.',
    prove: 'They cannot all decrease, and they cannot all increase.',
    rows: [
      ['c + s + h = 100 before, and also after', 'The three kinds together are all the animals'],
      ['If all three decrease, the new sum is less than 100', 'Each part is smaller'],
      ['This is impossible. So (i) cannot happen', 'The new sum is 100'],
      ['If all three increase, the new sum is more than 100', 'Each part is larger'],
      ['This is impossible. So (ii) cannot happen', 'The new sum is 100'],
    ],
  },
]

export const salinity: Proof[] = [
  {
    given: 'Dead Sea water (34%) is mixed with any amount of groundwater (0.01%).',
    prove: 'The mixture can never have a salinity of 0.001%.',
    rows: [
      ['The salinity of the mixture is a weighted mean of 34 and 0.01', 'The volumes are the weights'],
      ['It is at least as large as the smaller value, 0.01', 'A weighted mean lies between the smallest and the largest value'],
      ['0.001 < 0.01', 'Compare'],
      ['So 0.001% is impossible, whatever the volumes are', 'From the lines above'],
    ],
  },
]

export const percentChart: Proof[] = [
  {
    given: 'A stacked bar with parts p₁, …, pₙ and the total T > 0.',
    prove: 'It gives exactly one 100% bar, but many stacked bars give the same 100% bar.',
    rows: [
      [r`The shares are $\frac{p_1}{T} \times 100, \ldots, \frac{p_n}{T} \times 100$. So the 100% bar can be drawn`, 'All the numbers are known'],
      ['Multiply all the parts by a number k > 0. The new total is kT', 'Take out the factor k'],
      [r`The new shares are $\frac{kp_i}{kT} \times 100 = \frac{p_i}{T} \times 100$: the same as before`, 'Cancel k'],
      ['For different k the amounts are different, but the 100% bar is the same', 'For example k = 2 doubles every part'],
      ['So the amounts cannot be found from the 100% bar alone', 'Many stacked bars fit'],
    ],
  },
]
