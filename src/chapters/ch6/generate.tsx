import type { ReactNode } from 'react'
import type { Check, QuestionData } from '../../components/Question'
import { Pic } from '../../components/Pic'
import { arc, heron, ring } from '../../lib/curve'
import { fmt, pick, rand } from '../../lib/math'
import { about } from './checks'
import { BLUE, Sector } from './figures'

export type Topic = 'around' | 'arcs' | 'shapes' | 'heron' | 'fourgon' | 'circle'

let counter = 0
const PI = 22 / 7
const field = (label: string, v: number): Check => ({ kind: 'custom', fields: [{ label, placeholder: 'a number', check: about(v) }] })
/** Triangles with whole sides and a whole area. */
const HERON = [[13, 14, 15], [7, 15, 20], [9, 10, 17], [10, 13, 13], [8, 15, 17], [10, 17, 21], [11, 13, 20], [13, 20, 21], [17, 25, 28], [12, 17, 25], [5, 12, 13], [13, 13, 24]]

/** A fresh practice question on the topic. π is 22/7. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen6-${topic}-${counter++}`, noTrack: true }
  const q = (text: ReactNode, check: Check, hints: string[], steps: ReactNode[], visual?: ReactNode): QuestionData => ({ ...base, text, check, hints, steps, visual })
  switch (topic) {
    case 'around': {
      const r = rand(1, 12) * 3.5
      const C = 2 * PI * r
      if (rand(0, 1)) return q(`A circle has the radius ${r} cm. Find its circumference. (π = 22/7)`, field('Circumference in cm:', C), ['C = 2πr'], [`C = 2 × 22/7 × ${r} = ${fmt(C)} cm`])
      if (rand(0, 1)) return q(`The circumference of a circle is ${fmt(C)} cm. Find its radius. (π = 22/7)`, field('Radius in cm:', r), ['Divide by 2π = 44/7.'], [`r = ${fmt(C)} × 7/44 = ${r} cm`])
      const n = rand(2, 20) * 50
      return q(`A wheel has the diameter ${2 * r} cm. How many metres does it roll in ${n} turns? (π = 22/7)`, field('Distance in m:', (n * C) / 100), ['One turn is one circumference.', '1 m = 100 cm'], [`One turn: 22/7 × ${2 * r} = ${fmt(C)} cm`, `${n} turns: ${fmt(n * C)} cm = ${fmt((n * C) / 100)} m`])
    }
    case 'arcs': {
      const r = rand(1, 8) * 3.5
      const t = pick([30, 45, 60, 72, 90, 120, 135, 150, 240, 270])
      const l = (2 * PI * r * t) / 360
      const fig = <Sector t={t} r={String(r)} />
      if (rand(0, 1)) return q(`Find the length of the red arc. The radius is ${r} cm, and the angle is ${t}°. (π = 22/7)`, field('Length in cm:', l), ['Which part of the full circle is it?'], [`Circumference: 44/7 × ${r} = ${fmt(2 * PI * r)}`, `Arc: ${fmt(2 * PI * r)} × ${t}/360 = ${fmt(l)} cm`], fig)
      return q(`Find the perimeter of the blue sector. The radius is ${r} cm, and the angle is ${t}°. (π = 22/7)`, field('Perimeter in cm:', l + 2 * r), ['The perimeter is the arc and two radii.'], [`Arc: 44/7 × ${r} × ${t}/360 = ${fmt(l)}`, `Perimeter: ${fmt(l)} + 2 × ${r} = ${fmt(l + 2 * r)} cm`], fig)
    }
    case 'shapes': {
      const d = 7 * rand(1, 4)
      const a = rand(1, 6) * 5
      const area = rand(0, 1)
      const title = `Rectangle ${a} by ${d} with two half circles`
      const fig = <Pic title={title} areas={[[[...arc(a, d / 2, d / 2, -90, 90), ...arc(0, d / 2, d / 2, 90, 270)], BLUE]]} lines={[[ring([...arc(a, d / 2, d / 2, -90, 90), ...arc(0, d / 2, d / 2, 90, 270)]), BLUE], [[[0, 0], [0, d]], '#334155', true], [[[a, 0], [a, d]], '#334155', true]]} texts={[[a / 2, d * 0.13, `${a} cm`], [0, d / 2, `${d} cm`]]} />
      const r = d / 2
      if (area) return q('A running track is a rectangle with a half circle at each end. Find its area. (π = 22/7)', field('Area in cm²:', a * d + PI * r * r), ['Both half circles together are one circle.'], [`Rectangle: ${a} × ${d} = ${a * d}`, `Circle with the radius ${r}: 22/7 × ${r}² = ${fmt(PI * r * r)}`, `Together: ${fmt(a * d + PI * r * r)} cm²`], fig)
      return q('A shape is a rectangle with a half circle at each end. Find its perimeter. (π = 22/7)', field('Perimeter in cm:', 2 * a + PI * d), ['The dashed lines do not belong to the perimeter.'], [`Two straight sides: 2 × ${a} = ${2 * a}`, `Two half circles: 22/7 × ${d} = ${fmt(PI * d)}`, `Together: ${fmt(2 * a + PI * d)} cm`], fig)
    }
    case 'heron': {
      const k = rand(1, 3)
      const [a, b, c] = pick(HERON).map((x) => x * k)
      const s = (a + b + c) / 2
      const A = heron(a, b, c)
      const steps = [`s = (${a} + ${b} + ${c}) ÷ 2 = ${s}`, `s − a = ${s - a}, s − b = ${s - b}, s − c = ${s - c}`, `Area: √(${s} × ${s - a} × ${s - b} × ${s - c}) = ${fmt(A)}`]
      if (rand(0, 1)) return q(`A triangle has the sides ${a} cm, ${b} cm and ${c} cm. Find its area.`, field('Area in cm²:', A), ['First find s, half of the perimeter.', 'Area = √(s(s − a)(s − b)(s − c))'], steps)
      return q(`A triangle has the sides ${a} cm, ${b} cm and ${c} cm. Find its height on the side of ${c} cm.`, field('Height in cm:', (2 * A) / c), ['First find the area with Heron’s formula.', 'Area = ½ × base × height'], [...steps, `½ × ${c} × h = ${fmt(A)}, so h = ${fmt((2 * A) / c)} cm`])
    }
    case 'fourgon': {
      switch (rand(0, 3)) {
        case 0: { const [b, h, s] = [rand(5, 20), rand(3, 12), rand(1, 6)]; return q(`A parallelogram has the base ${b} cm and the height ${h} cm. Its slanting side is ${h + s} cm long. Find its area.`, field('Area in cm²:', b * h), ['Which number do you not need?'], [`Base × height: ${b} × ${h} = ${b * h}. The slanting side is not needed.`]) }
        case 1: { const [a, d, h] = [rand(3, 12), rand(1, 10), rand(2, 12)]; const b = a + d; return q(`The parallel sides of a trapezium are ${a} cm and ${b} cm. Its height is ${h} cm. Find its area.`, field('Area in cm²:', ((a + b) * h) / 2), ['½ × sum of the parallel sides × height'], [`½ × (${a} + ${b}) × ${h} = ${((a + b) * h) / 2}`]) }
        case 2: { const [p, d] = [rand(4, 20), rand(4, 20)]; return q(`The diagonals of a rhombus are ${p} cm and ${d} cm long. Find its area.`, field('Area in cm²:', (p * d) / 2), ['A rhombus is a kite.'], [`½ × ${p} × ${d} = ${(p * d) / 2}`]) }
        default: { const [p, a, b] = pick([[5, 12, 13], [3, 4, 5], [8, 15, 17], [6, 8, 10]]); const t = rand(2, 12); return q(`An isosceles trapezium has the parallel sides ${t} cm and ${t + 2 * p} cm. Each slanting side is ${b} cm long. Find its area.`, field('Area in cm²:', (t + p) * a), [`The longer side is ${2 * p} cm longer: ${p} cm at each end.`, 'Find the height with the Baudhāyana–Pythagoras theorem.'], [`Height: √(${b}² − ${p}²) = ${a}`, `Area: ½ × (${t} + ${t + 2 * p}) × ${a} = ${(t + p) * a}`]) }
      }
    }
    case 'circle': {
      const r = rand(1, 6) * 7
      const A = PI * r * r
      switch (rand(0, 2)) {
        case 0: return q(`Find the area of a circle with the diameter ${2 * r} cm. (π = 22/7)`, field('Area in cm²:', A), ['First find the radius.'], [`r = ${r}`, `Area: 22/7 × ${r}² = ${fmt(A)} cm²`])
        case 1: { const t = pick([30, 45, 60, 90, 120, 180, 270]); return q(`Find the area of the blue sector. The radius is ${r} cm, and the angle is ${t}°. (π = 22/7)`, field('Area in cm²:', (A * t) / 360), ['Which part of the full circle is it?'], [`Circle: 22/7 × ${r}² = ${fmt(A)}`, `Sector: ${fmt(A)} × ${t}/360 = ${fmt((A * t) / 360)} cm²`], <Sector t={t} r={String(r)} />) }
        default: { const w = 7 * rand(1, 3); const R = r + w; return q(`A round garden has the radius ${r} m. Around it there is a path that is ${w} m wide. Find the area of the path. (π = 22/7)`, field('Area in m²:', PI * (R * R - r * r)), ['Large circle minus small circle'], [`Large radius: ${r} + ${w} = ${R}`, `22/7 × (${R}² − ${r}²) = 22/7 × ${R * R - r * r} = ${fmt(PI * (R * R - r * r))} m²`]) }
      }
    }
  }
}
