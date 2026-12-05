// Letter-by-letter entrance for display type. The full text stays available to
// assistive technology; the split letters are decorative and visible without JS.
export function SplitLetters({ text, offset = 0 }: { text: string; offset?: number }) {
  let index = offset
  return (
    <>
      <span className="split-sr">{text}</span>
      <span className="split" aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={`${word}-${w}`}>{w > 0 && ' '}<span className="split-word">
            {word.split('').map((char, c) => (
              <span className="split-ch" key={c} style={{ '--i': index++ } as React.CSSProperties}>
                {char}
              </span>
            ))}
          </span></span>
        ))}
      </span>
    </>
  )
}
