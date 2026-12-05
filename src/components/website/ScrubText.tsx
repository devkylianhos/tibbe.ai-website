// Words light up one by one while the paragraph scrolls through the viewport.
// PremiumMotion drives the opacity; without it every word stays fully visible.
export function ScrubText({ text }: { text: string }) {
  return (
    <span data-scrub>
      {text.split(' ').map((word, i) => (
        <span className="scrub-word" key={`${word}-${i}`}>
          {word}{' '}
        </span>
      ))}
    </span>
  )
}
