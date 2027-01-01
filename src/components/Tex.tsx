import katex from 'katex'
import { useMemo } from 'react'

/** Inline maths. Usage: <M>2x + 3</M> or <M tex="2x+3" /> */
export function M({ children, tex, block }: { children?: string | number; tex?: string; block?: boolean }) {
  const src = tex ?? String(children ?? '')
  const html = useMemo(
    () => katex.renderToString(src, { throwOnError: false, displayMode: !!block, strict: 'ignore' }),
    [src, block],
  )
  return block ? (
    <div className="eq-big" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span dangerouslySetInnerHTML={{ __html: html }} />
  )
}

/** Display (block) maths. */
export function MB({ children, tex }: { children?: string; tex?: string }) {
  return <M block tex={tex ?? children} />
}
