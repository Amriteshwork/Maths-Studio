import { M } from './Tex'

/** Text with light markup: $tex$ for maths and **bold**. Keeps long worked solutions readable as plain strings. */
export function Rich({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\$[^$]+\$|\*\*.+?\*\*|≠)/g).map((part, i) => {
        if (part.startsWith('$') && part.length > 2) return <M key={i} tex={part.slice(1, -1)} />
        // Some system fonts draw this sign badly, so use the maths font.
        if (part === '≠') return <M key={i} tex="\neq" />
        if (part.startsWith('**')) {
          return (
            <b key={i}>
              <Rich>{part.slice(2, -2)}</Rich>
            </b>
          )
        }
        return part
      })}
    </>
  )
}
