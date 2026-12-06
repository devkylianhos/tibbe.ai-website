import type { CSSProperties } from 'react'

/** Splits a line into characters for a staggered entrance. Screen readers get the plain text. */
export function SplitText({ text, start = 0, className = '' }: { text: string; start?: number; className?: string }) {
  let index = start
  return (
    <span className={`split-line ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="split-line__chars" aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span className="split-word" key={w}>
            {Array.from(word).map((char, c) => (
              <span className="split-char" key={c} style={{ '--i': index++ } as CSSProperties}>{char}</span>
            ))}
            {w < text.split(' ').length - 1 && <span className="split-space"> </span>}
          </span>
        ))}
      </span>
    </span>
  )
}

export const splitLength = (text: string) => text.replace(/ /g, '').length
