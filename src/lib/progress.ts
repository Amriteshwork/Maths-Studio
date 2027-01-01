import { useSyncExternalStore } from 'react'

/** Tiny localStorage-backed store of solved question ids. */
const KEY = 'maths-studio-progress-v1'
let solved: Set<string> = load()
const listeners = new Set<() => void>()

function load(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}

function emit() {
  localStorage.setItem(KEY, JSON.stringify([...solved]))
  listeners.forEach((l) => l())
}

export function markSolved(id: string) {
  if (solved.has(id)) return
  solved = new Set(solved).add(id)
  emit()
}

export function resetProgress(prefix?: string) {
  solved = prefix ? new Set([...solved].filter((s) => !s.startsWith(prefix))) : new Set()
  emit()
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useSolved(): Set<string> {
  return useSyncExternalStore(subscribe, () => solved)
}
