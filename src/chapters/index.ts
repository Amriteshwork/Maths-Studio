import type { Grade } from './types'
import { chapter1 } from './ch1'
import { chapter2 } from './ch2'
import { chapter3 } from './ch3'
import { chapter4 } from './ch4'
import { chapter5 } from './ch5'
import { chapter6 } from './ch6'
import { chapter7 } from './ch7'
import { chapter8 } from './ch8'
import { chapter10 } from './ch10'
import { chapter11 } from './ch11'
import { chapter12 } from './ch12'
import { chapter13 } from './ch13'
import { chapter14 } from './ch14'
import { chapter9 } from './ch9'

export const grades: Grade[] = [
  {
    slug: 'class-9',
    title: 'Class 9',
    chapters: [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9, chapter10, chapter11, chapter12, chapter13, chapter14],
  },
]

export function findChapter(gradeSlug?: string, chapterSlug?: string) {
  const grade = grades.find((g) => g.slug === gradeSlug)
  const chapter = grade?.chapters.find((c) => c.slug === chapterSlug)
  return { grade, chapter }
}
