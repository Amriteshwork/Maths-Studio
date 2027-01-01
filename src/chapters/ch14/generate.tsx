import type { QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import { pick, rand } from '../../lib/math'
import { piIs, valueIs } from './checks'

export type Topic = 'cuboid' | 'cylinder' | 'cone' | 'sphere' | 'scale' | 'melt'

let counter = 0
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]
const PI = 'a number, or a multiple of π'

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen14-${topic}-${counter++}`, noTrack: true }
  const field = (label: string, check: ReturnType<typeof valueIs>, placeholder = 'a number') => ({ label, check, placeholder })
  const tex = (...lines: string[]) => lines.map((t) => <M key={t} tex={t} />)
  switch (topic) {
    case 'cuboid': {
      const [l, w, h] = [rand(2, 15), rand(2, 12), rand(2, 10)]
      if (pick([0, 1])) {
        const v = l * w * h
        return { ...base, text: `A cuboid has the volume ${v} cm³. Its length is ${l} cm and its width is ${w} cm. Find its height and its total surface area.`, check: { kind: 'custom', fields: [field('Height, in cm:', valueIs(h)), field('Surface area, in cm²:', valueIs(2 * (l * w + w * h + h * l)))] }, hints: ['Height = volume ÷ area of the base.'], steps: tex(`h = ${v} \\div (${l} \\times ${w}) = ${h}`, `2(${l * w} + ${w * h} + ${h * l}) = ${2 * (l * w + w * h + h * l)}`) }
      }
      return { ...base, text: `A box without a lid is ${l} cm long, ${w} cm wide and ${h} cm high. Find its volume, and the area of cardboard needed.`, check: { kind: 'custom', fields: [field('Volume, in cm³:', valueIs(l * w * h)), field('Cardboard, in cm²:', valueIs(l * w + 2 * (w * h + h * l)))] }, hints: ['Without a lid there are only five faces.'], steps: tex(`${l} \\times ${w} \\times ${h} = ${l * w * h}`, `${l} \\times ${w} + 2 \\times ${w} \\times ${h} + 2 \\times ${h} \\times ${l} = ${l * w + 2 * (w * h + h * l)}`) }
    }
    case 'cylinder': {
      const [r, h] = [rand(2, 12), rand(3, 20)]
      const k = pick([0, 1, 2])
      const [what, n, form] = [['the amount of metal sheet for a tin that is closed at both ends', 2 * r * (r + h), `2\\pi r(h + r) = 2\\pi \\times ${r} \\times ${h + r}`], ['the area of metal for a tumbler (open at the top)', 2 * r * h + r * r, `\\pi r(2h + r) = \\pi \\times ${r} \\times ${2 * h + r}`], ['the area of the paper label around the side of a tin', 2 * r * h, `2\\pi rh = 2\\pi \\times ${r} \\times ${h}`]][k] as [string, number, string]
      return { ...base, text: `A cylinder has the radius ${r} cm and the height ${h} cm. Find its volume, and ${what}.`, check: { kind: 'custom', fields: [field('Volume, in cm³:', piIs(r * r * h), PI), field('Area, in cm²:', piIs(n), PI)] }, hints: ['Which circles belong to the surface: both, one or none?'], steps: tex(`\\pi r^2h = \\pi \\times ${r * r} \\times ${h} = ${r * r * h}\\pi`, `${form} = ${n}\\pi`) }
    }
    case 'cone': {
      const t = pick(TRIPLES)
      const q = t[2] < 14 ? rand(1, 3) : 1
      const [r, h] = (pick([0, 1]) ? [t[0], t[1]] : [t[1], t[0]]).map((v) => v * q)
      const l = t[2] * q
      const v3 = r * r * h
      return { ...base, text: `A cone has the base radius ${r} cm and the height ${h} cm. Find its slant height, its curved surface area and its volume.`, check: { kind: 'custom', fields: [field('Slant height, in cm:', valueIs(l)), field('Curved surface area, in cm²:', piIs(r * l), PI), field('Volume, in cm³:', piIs(v3 / 3), PI)] }, hints: ['l² = h² + r²', 'Do not forget the factor 1/3 in the volume.'], steps: tex(`l = \\sqrt{${h * h} + ${r * r}} = \\sqrt{${l * l}} = ${l}`, `\\pi rl = \\pi \\times ${r} \\times ${l} = ${r * l}\\pi`, `\\frac{1}{3}\\pi r^2h = \\frac{1}{3}\\pi \\times ${r * r} \\times ${h} ${v3 % 3 ? '\\approx' : '='} ${+(v3 / 3).toFixed(2)}\\pi`) }
    }
    case 'sphere': {
      const r = 3 * rand(1, 7)
      if (pick([0, 1])) return { ...base, text: `A sphere has the radius ${r} cm. Find its surface area and its volume.`, check: { kind: 'custom', fields: [field('Surface area, in cm²:', piIs(4 * r * r), PI), field('Volume, in cm³:', piIs((4 * r ** 3) / 3), PI)] }, hints: ['4πr² and 4πr³/3'], steps: tex(`4\\pi \\times ${r}^2 = ${4 * r * r}\\pi`, `\\frac{4}{3}\\pi \\times ${r}^3 = ${(4 * r ** 3) / 3}\\pi`) }
      return { ...base, text: `A solid hemisphere has the radius ${r} cm. Find its total surface area and its volume.`, check: { kind: 'custom', fields: [field('Total surface area, in cm²:', piIs(3 * r * r), PI), field('Volume, in cm³:', piIs((2 * r ** 3) / 3), PI)] }, hints: ['A solid hemisphere also has a flat circle.'], steps: tex(`2\\pi r^2 + \\pi r^2 = 3\\pi \\times ${r}^2 = ${3 * r * r}\\pi`, `\\frac{2}{3}\\pi \\times ${r}^3 = ${(2 * r ** 3) / 3}\\pi`) }
    }
    case 'scale': {
      const p = pick([10, 20, 30, 50, 100])
      const k = 1 + p / 100
      const solid = pick(['cube', 'sphere'])
      const [a, v] = [+(100 * (k * k - 1)).toFixed(4), +(100 * (k ** 3 - 1)).toFixed(4)]
      return { ...base, text: `The ${solid === 'cube' ? 'side of a cube' : 'radius of a sphere'} is increased by ${p}%. By how many percent do the surface area and the volume increase?`, check: { kind: 'custom', fields: [field('Surface area, in %:', valueIs(a, 0.001)), field('Volume, in %:', valueIs(v, 0.001))] }, hints: [`Every length is multiplied by ${k}.`], steps: [<span key="a">Area: <M tex={`${k}^2 = ${+(k * k).toFixed(4)}`} />, so it grows by {a}%.</span>, <span key="v">Volume: <M tex={`${k}^3 = ${+(k ** 3).toFixed(6)}`} />, so it grows by {v}%.</span>] }
    }
    case 'melt': {
      const r = rand(1, 4)
      const m = rand(2, 5)
      const R = r * m
      if (pick([0, 1])) return { ...base, text: `A metal ball of radius ${R} cm is melted, and made into small balls of radius ${r} cm. How many small balls do we get?`, check: { kind: 'custom', fields: [field('Number of balls:', valueIs(m ** 3))] }, hints: ['The volume stays the same. Does π matter?'], steps: tex(`\\left(\\frac{${R}}{${r}}\\right)^3 = ${m}^3 = ${m ** 3}`) }
      const h = 3 * rand(1, 5)
      return { ...base, text: `A metal cylinder of radius ${R} cm and height ${h} cm is melted, and made into cones of radius ${r} cm and height ${h} cm. How many cones do we get?`, check: { kind: 'custom', fields: [field('Number of cones:', valueIs(3 * m * m))] }, hints: ['A cone is one third of its cylinder.', 'The base of the cylinder is larger too.'], steps: tex(`\\pi \\times ${R * R} \\times ${h} = ${R * R * h}\\pi`, `\\frac{1}{3}\\pi \\times ${r * r} \\times ${h} = ${(r * r * h) / 3}\\pi`, `${R * R * h} \\div ${(r * r * h) / 3} = ${3 * m * m}`) }
    }
  }
}
