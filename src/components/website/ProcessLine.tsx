/** One calm process line: numbered steps connected by a single rule. */
export function ProcessLine({ steps, label }: { steps: readonly string[]; label?: string }) {
  return (
    <ol className="v6-flow" aria-label={label} style={{ ['--steps' as string]: steps.length }}>
      {steps.map((step, index) => (
        <li key={step}>
          <span className="v6-flow__dot" aria-hidden="true" />
          <span className="web-mono">0{index + 1}</span>
          <span className="v6-flow__text">{step}</span>
        </li>
      ))}
    </ol>
  )
}
