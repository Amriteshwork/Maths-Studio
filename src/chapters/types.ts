import type { ComponentType, LazyExoticComponent } from 'react'

export interface Section {
  slug: string
  num: string
  title: string
  component: LazyExoticComponent<ComponentType>
}

export interface Chapter {
  slug: string
  num: number
  title: string
  blurb: string
  sections: Section[]
  /** All question ids in the chapter, for progress. */
  questionIds: string[]
}

export interface Grade {
  slug: string
  title: string
  chapters: Chapter[]
}
