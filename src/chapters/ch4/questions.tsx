import { build, choice, parts, text, yesNo } from '../../components/parts'
import { ratIs } from '../ch3/checks'
import { expanded, exprIs, factored, numbersAre, sides, simplified } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const r = String.raw
const SUM = 'like 9x^2 + 6xy + y^2'
const PROD = 'like (3x + y)^2 or (x + 2)(x - 5)'
const FRAC = 'like (x + 1)/(x - 2)'
const num = (label: string, n: number) => text(label, ratIs(n))
const ex = (label: string, want: string) => text(label, expanded(want), SUM)
const fa = (label: string, want: string) => text(label, factored(want), PROD)

export const ex41 = build(S.ex41, ids.ex41, [
  [
    parts(ex(r`(i) $(7x + 4y)^2$`, '49x^2+56xy+16y^2'), ex(r`(ii) $\left(\frac{7}{5}x + \frac{3}{2}y\right)^2$`, '(49/25)x^2+(21/5)xy+(9/4)y^2'), ex(r`(iii) $(2.5p + 1.5q)^2$`, '6.25p^2+7.5pq+2.25q^2'), ex(r`(iv) $\left(\frac{3}{4}s + 8t\right)^2$`, '(9/16)s^2+12st+64t^2'), ex(r`(v) $\left(x + \frac{1}{2y}\right)^2$`, 'x^2+x/y+1/(4y^2)'), ex(r`(vi) $\left(\frac{1}{x} + \frac{1}{y}\right)^2$`, '1/x^2+2/(xy)+1/y^2')),
    ['First squared + twice the product + second squared.', 'In (v), x times 1/(2y), two times, gives x/y.'],
  ],
  [parts(num(r`(i) $(64)^2$`, 4096), num(r`(ii) $(105)^2$`, 11025), num(r`(iii) $(205)^2$`, 42025)), ['64 = 60 + 4, 105 = 100 + 5, 205 = 200 + 5']],
])

export const ex42 = build(S.ex42, ids.ex42, [
  [
    parts(fa(r`(i) $9x^2 + 24xy + 16y^2$`, '(3x+4y)^2'), fa(r`(ii) $4s^2 + 20st + 25t^2$`, '(2s+5t)^2'), fa(r`(iii) $49x^2 + 28xy + 4y^2$`, '(7x+2y)^2'), fa(r`(iv) $64p^2 + \frac{32}{3}pq + \frac{4}{9}q^2$`, '(8p+(2/3)q)^2'), fa(r`(v) $3a^2 + 4ab + \frac{4}{3}b^2$`, '(1/3)(3a+2b)^2'), fa(r`(vi) $\frac{9}{5}s^2 + 6sv + 5v^2$`, '(1/5)(3s+5v)^2')),
    ['What must you square to get the first term? And the last term?', 'In (v) take out 1/3, and in (vi) take out 1/5.'],
  ],
  [parts(num(r`(i) $(79)^2$`, 6241), num(r`(ii) $(193)^2$`, 37249), num(r`(iii) $(299)^2$`, 89401)), ['79 = 80 − 1, 193 = 200 − 7, 299 = 300 − 1', 'The last term is added, not subtracted.']],
])

export const ex43 = build(S.ex43, ids.ex43, [
  [parts(num(r`(i) $117^2$`, 13689), num(r`(ii) $78^2$`, 6084), num(r`(iii) $198^2$`, 39204), num(r`(iv) $214^2$`, 45796), num(r`(v) $1104^2$`, 1218816), num(r`(vi) $1120^2$`, 1254400)), ['Look for the nearest round number.', '214 = 200 + 10 + 4 and 1104 = 1100 + 4']],
  [
    parts(fa(r`(i) $16y^2 - 24y + 9$`, '(4y-3)^2'), fa(r`(ii) $\frac{9}{4}s^2 + 6st + 4t^2$`, '((3/2)s+2t)^2'), fa(r`(iii) $\frac{m^2}{9} + \frac{mk}{3} + \frac{k^2}{4} + 3nk + 2mn + 9n^2$`, '(m/3+k/2+3n)^2'), fa(r`(iv) $\frac{p^2}{16} - 2 + \frac{16}{p^2}$`, '(p/4-4/p)^2'), fa(r`(v) $9a^2 + 4b^2 + c^2 - 12ab + 6ac - 4bc$`, '(3a-2b+c)^2')),
    ['First find the squares. Then test the mixed terms.', 'In (v), which letter is in both negative terms?'],
  ],
  [parts(ex(r`(i) $(p + 3q + 7r)^2$`, 'p^2+9q^2+49r^2+6pq+42qr+14rp'), ex(r`(ii) $(3x - 2y + 4z)^2$`, '9x^2+4y^2+16z^2-12xy-16yz+24zx')), ['Three squares and three double products.', 'In (ii) the second term is −2y.']],
  [parts(yesNo('Is it an identity?', false, 'Put in a = 1, b = 0, c = 0.'), num('For a = 1, b = 0, c = 0 the left side is', 3), num('and the right side is', 2)), ['Test it with small numbers, for example 1, 0, 0.']],
])

export const ex44 = build(S.ex44, ids.ex44, [
  [
    parts(fa('(i) Both brackets:', '(s-3)(s-8)'), text('(ii) The missing bracket:', exprIs('3x-7'), 'like 2x + 5'), num('(iii) First blank: (2x − ?)', 3), text('(iii) Second blank: (? + 2)', exprIs('5x'), 'like 4x'), fa('(iv) Both brackets:', '(3x+2)(2x+1)')),
    ['(i) Which two numbers have the sum −11 and the product 24?', '(iv) Find two numbers with the sum 7 and the product 6 × 2.'],
  ],
  [
    parts(num(r`(i) $(41)^2$`, 1681), num(r`(ii) $(27)^2$`, 729), num(r`(iii) $(23 \times 17)$`, 391), num(r`(iv) $(135)^2$`, 18225), num(r`(v) $(97)^2$`, 9409), num(r`(vi) $(18 \times 29)$`, 522), num(r`(vii) $(34 \times 43)$`, 1462), num(r`(viii) $(205)^2$`, 42025)),
    ['23 × 17 = (20 + 3)(20 − 3)', '18 × 29 = (20 − 2)(20 + 9) and 34 × 43 = (40 − 6)(40 + 3)'],
  ],
  [
    parts(fa(r`(i) $9a^2 + b^2 + 4c^2 - 6ab + 12ac - 4bc$`, '(3a-b+2c)^2'), fa(r`(ii) $16s^2 + 25t^2 - 40st$`, '(4s-5t)^2'), fa(r`(iii) $r^2 - r - 42$`, '(r-7)(r+6)'), fa(r`(iv) $49g^2 + 14gh + h^2$`, '(7g+h)^2'), fa(r`(v) $64u^2 + 121v^2 + 4w^2 - 176uv - 32uw + 44vw$`, '(8u-11v-2w)^2')),
    ['Six terms: the square of a sum of three.', '(iii) The product −42 is negative. So the signs are different.'],
  ],
])

export const ex45 = build(S.ex45, ids.ex45, [
  [
    parts(
      fa('(i) The top in factors:', '3(p-3q)(p+2q)'),
      fa('(i) The bottom in factors:', '(p+5q)(p-2q)'),
      choice('(i) What can be cancelled?', ['p + 2q', 'p − 2q', 'nothing'], 2, 'Compare the signs: p + 2q is not p − 2q.'),
      text(r`(ii) $\dfrac{n^3 - 3n^2m + 3nm^2 - m^3}{5m^2 - 10mn + 5n^2}$`, simplified('(n-m)/5', { m: 1, n: 1 }), FRAC),
      text(r`(iii) $\dfrac{w^3 - v^3 + x^3 + 3wvx}{w^2 + v^2 + x^2 - 2wv - 2vx + 2wx}$`, simplified('(w^2+v^2+x^2+wv+vx-wx)/(w-v+x)', { w: 1, v: 3, x: 2 }), FRAC),
      text(r`(iv) $\dfrac{4y^2 - 20yz + 25z^2}{25z^2 - 4y^2}$`, simplified('(5z-2y)/(5z+2y)', { y: 5, z: 2 }), FRAC),
      text(r`(v) $\dfrac{(x^2 + x - 6)(x^2 - 7x + 12)}{(x^2 - 6x + 8)(x^2 - 9)}$`, simplified('1', { x: 2 }, { x: 3 }, { x: 4 }, { x: -3 }), FRAC),
      text(r`(vi) $\dfrac{p^4 - 16}{p^2 - 4p + 4}$`, simplified('(p+2)(p^2+4)/(p-2)', { p: 2 }), FRAC),
    ),
    ['Factorise the top and the bottom. Only then cancel.', '(ii) The top is (n − m)³.', '(iii) The bottom is (w − v + x)². The top is the identity for three cubes with w, −v, x.', '(vi) p⁴ − 16 = (p² − 4)(p² + 4)'],
  ],
])

export const exEnd = build(S.exEnd, ids.end, [
  [
    parts(
      ex(r`(i) $(-3x + 4)^2$`, '9x^2-24x+16'), ex(r`(ii) $(2s + 7)(2s - 7)$`, '4s^2-49'), ex(r`(iii) $\left(p^2 + \frac{1}{2}\right)\left(p^2 - \frac{1}{2}\right)$`, 'p^4-1/4'), ex(r`(iv) $(2n + 7)(2n - 7)$`, '4n^2-49'), ex(r`(v) $(s - 2t)(s^2 + 2st + 4t^2)$`, 's^3-8t^3'), ex(r`(vi) $\left(\frac{1}{2r} - 4r\right)^2$`, '1/(4r^2)-4+16r^2'),
      ex(r`(vii) $(-3m + 4k - l)^2$`, '9m^2+16k^2+l^2-24mk-8kl+6lm'), ex(r`(viii) $\left(x - \frac{1}{3}y\right)^3$`, 'x^3-x^2y+(1/3)xy^2-(1/27)y^3'), ex(r`(ix) $\left(\frac{7}{2}k - \frac{2}{3}m\right)^3$`, '(343/8)k^3-(49/2)k^2m+(14/3)km^2-(8/27)m^3'),
    ),
    ['(ii), (iii), (iv): (a + b)(a − b) = a² − b²', '(v) is the difference of two cubes.', '(viii), (ix): (a − b)³ = a³ − 3a²b + 3ab² − b³'],
  ],
  [parts(num(r`(i) $17 \times 21$`, 357), num(r`(ii) $104 \times 96$`, 9984), num(r`(iii) $24 \times 16$`, 384), num(r`(iv) $147^3$`, 3176523), num(r`(v) $199^3$`, 7880599), num(r`(vi) $127^3$`, 2048383), num(r`(vii) $(-107)^3$`, -1225043), num(r`(viii) $(-299)^3$`, -26730899)), ['17 × 21 = (19 − 2)(19 + 2)', '147 = 150 − 3, 199 = 200 − 1, 127 = 130 − 3']],
  [
    parts(
      fa(r`(i) $4y^2 + 1 + \frac{1}{16y^2}$`, '(2y+1/(4y))^2'), fa(r`(ii) $9m^2 - \frac{1}{25n^2}$`, '(3m+1/(5n))(3m-1/(5n))'), fa(r`(iii) $27b^3 - \frac{1}{64b^3}$`, '(3b-1/(4b))(9b^2+3/4+1/(16b^2))'), fa(r`(iv) $x^2 + \frac{5x}{6} + \frac{1}{6}$`, '(x+1/2)(x+1/3)'), fa(r`(v) $27u^3 - \frac{1}{125} - \frac{27u^2}{5} + \frac{9u}{25}$`, '(3u-1/5)^3'), fa(r`(vi) $64y^3 + \frac{1}{125}z^3$`, '(4y+z/5)(16y^2-(4/5)yz+z^2/25)'),
      fa(r`(vii) $p^3 + 27q^3 + r^3 - 9pqr$`, '(p+3q+r)(p^2+9q^2+r^2-3pq-3qr-rp)'), fa(r`(viii) $9m^2 - 12m + 4$`, '(3m-2)^2'), fa(r`(ix) $9x^3 - \frac{8}{3}y^3 + \frac{z^3}{3} + 6xyz$`, '(1/3)(3x-2y+z)(9x^2+4y^2+z^2+6xy+2yz-3xz)'),
      choice('(x) Compare with (2x + 3y + 6z)². What do you find?', ['It is the same.', 'The numbers 12 and 24 are exchanged in the book.', 'The term 36yz is wrong.'], 1, '2 · 2x · 3y = 12xy and 2 · 2x · 6z = 24xz.'),
      fa('(x) The corrected expression in factors:', '(2x+3y+6z)^2'), fa(r`(xi) $27u^3 - \frac{1}{216} - \frac{9u^2}{2} + \frac{u}{4}$`, '(3u-1/6)^3'),
    ),
    ['Look for squares or cubes: 27 = 3³, 64 = 4³, 125 = 5³, 216 = 6³', '(vii) and (ix): a³ + b³ + c³ − 3abc', '(ix) First take out 1/3.'],
  ],
  [parts(text(r`(i) $\dfrac{4x^2 + 4x + 1}{4x^2 - 1}$`, simplified('(2x+1)/(2x-1)', { x: -0.5 }), FRAC), text(r`(ii) $\dfrac{9(3a^3 - 24b^3)}{9a^2 - 36b^2}$`, simplified('3(a^2+2ab+4b^2)/(a+2b)', { a: 2, b: 1 }), FRAC), text(r`(iii) $\dfrac{s^3 + 125t^3}{s^2 - 2st - 35t^2}$`, simplified('(s^2-5st+25t^2)/(s-7t)', { s: -5, t: 1 }), FRAC)), ['Top of (i): a perfect square. Bottom: a difference of squares.', '(ii) a³ − 8b³ and (iii) s³ + 125t³ have known factors.']],
  [parts(text('(i) Length and breadth:', sides('5a-3b', '5a-3b'), 'like 2a + b, 2a - b'), text('(ii) Length and breadth:', sides('6s+7t', '6s-7t'), 'like 2a + b, 2a - b')), ['Write the area as a product of two factors.']],
  [parts(text('(i) Three sides:', sides('6', 'a+2b', 'a-2b'), 'like 5, a + b, a - b'), text('(ii) Three sides:', sides('3p', 's-1', 's-4'), 'like 2p, s + 1, s - 2')), ['First take out the common factor.']],
  [parts(text('Area of the path:', exprIs('4s^2+160s'), 'like 2s^2 + 30s')), ['How long is the side of the big square? The path is on both sides.', 'Big square minus small square.']],
  [parts(text('Both possible numbers:', numbersAre(3, 1 / 3), 'like 2, 1/2')), ['x + 1/x = 10/3. Multiply by 3x.', '3x² − 10x + 3 = 0: split −10 into −9 and −1.']],
  [parts(text('Length in hastas:', exprIs('x+3'), 'like 2x + 5')), ['(2x + 1)(? + ?) = 2x² + 7x + 3']],
  [
    parts(choice('If x − 2 is a factor, then for x = 2 the expression is', ['2', '0', '1'], 1, 'One factor is 0. So the product is 0.'), text('So 4p + 10 + r = 0 and p + 10 + 4r = 0. Then p and r are both equal to', ratIs(-2))),
    ['Put x = 2, and then x = 1/2.', 'Subtract the two equations.'],
  ],
  [parts(num('a² + b² + c² =', 5), num('(a² + b² + c²) − (ab + bc + ca) =', -5), num('a³ + b³ + c³ − 3abc =', -25)), ['(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)']],
  [
    parts(text('n³ − n in factors:', factored('(n-1)n(n+1)'), 'three factors'), choice('Why is the product divisible by 6?', ['All three numbers are even.', 'Among three consecutive numbers there is an even one and a multiple of 3.', 'One of the numbers is always 6.'], 1, 'Try 1 × 2 × 3, 2 × 3 × 4 and 7 × 8 × 9.')),
    ['First take out n.', 'n² − 1 is a difference of squares.'],
  ],
  [parts(num(r`(i) $x^3 + y^3 - 12xy + 64$`, 0), num(r`(ii) $x^3 - 8y^3 - 36xy - 216$`, 0)), ['64 = 4³ and 216 = 6³', 'What is the sum of the three numbers that are cubed?']],
])
