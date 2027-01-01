import { questionFrom } from './fromSolution'
import type { Check, Part, QuestionData } from './Question'
import { Rich } from './Rich'
import type { Solution } from './WorkedSolutions'

/** Short ways to write multi-part questions. Labels and options may use $tex$ and **bold**. */
export const text = (label: string, check: (s: string) => { ok: boolean; msg?: string }, placeholder = 'a number'): Part => ({ type: 'text', label: <Rich>{label}</Rich>, placeholder, check })

export const choice = (label: string, options: string[], correct: number, why: string): Part => ({ type: 'choice', label: <Rich>{label}</Rich>, options: options.map((o, i) => <Rich key={i}>{o}</Rich>), correct, why })

export const yesNo = (label: string, yes: boolean, why: string) => choice(label, ['Yes', 'No'], yes ? 0 : 1, why)

export const parts = (...p: Part[]): Check => ({ kind: 'parts', parts: p })

/** Questions built from worked solutions, in order: [check, hints] for each. */
export const build = (sols: Solution[], ids: string[], specs: [Check, string[]][]): QuestionData[] => specs.map(([check, hints], i) => questionFrom(sols[i], ids[i], check, hints))
