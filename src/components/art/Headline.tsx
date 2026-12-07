/** Two-line display headline. The second line gets its own indent. Visible on first paint, no entrance hiding. */
export function Headline({ lines, id, as: Tag = 'h1', className = '' }: { lines: readonly string[]; id?: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag id={id} className={`art-headline ${className}`}>
      {lines.map((line, index) => (
        <span key={line} className={`art-headline__line ${index > 0 ? 'art-headline__line--indent' : ''}`}>{line}{index < lines.length - 1 ? ' ' : ''}</span>
      ))}
    </Tag>
  )
}
