import type { Part } from '../../components/Question'
import { Rich } from '../../components/Rich'
import { cap, ifThen } from './bank'

/**
 * "Choose the converse" with two common wrong answers: the same statement in other words,
 * and the statement with both parts negated.
 * cx and cy are the parts y and x worded naturally for "If cx, then cy".
 */
export function conversePart(x: string, y: string, turn: number, cx = y, cy = x): Part {
  const options = [ifThen(cx, cy), `${cap(cx)} when ${cy}.`, `If it is not true that ${x}, then it is not true that ${y}.`]
  const k = turn % 3
  const order = [...options.slice(k), ...options.slice(0, k)]
  return {
    type: 'choice',
    label: 'Which is the converse?',
    options: order.map((o, i) => <Rich key={i}>{o}</Rich>),
    correct: (3 - k) % 3,
    why: 'To get the converse of "if X then Y", swap the parts: "if Y then X". Saying "Y when X" does not change the meaning.',
  }
}

export function truthPart(label: string, truth: boolean, why?: string): Part {
  return { type: 'choice', label, options: ['True', 'False'], correct: truth ? 0 : 1, why }
}
