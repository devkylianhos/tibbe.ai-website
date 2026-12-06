/** Native accordions: keyboard and screen reader support without JavaScript. */
export function FaqList({ title, items, id }: { title: string; items: readonly (readonly [string, string])[]; id?: string }) {
  return (
    <section id={id} className="web-section web-faq" aria-labelledby={`${id ?? 'faq'}-title`}>
      <div className="web-container web-faq__grid">
        <div data-reveal><h2 id={`${id ?? 'faq'}-title`}>{title}</h2></div>
        <div data-reveal>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
