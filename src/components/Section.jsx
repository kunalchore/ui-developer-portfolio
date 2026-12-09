// A page section drawn as a design "frame": a name tag above a white artboard.
export default function Section({ id, name, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6">
      <p className="mb-2 ml-1 text-sm font-semibold text-blue">{name}</p>
      <div className="rounded-lg bg-paper p-6 shadow-frame ring-1 ring-ink/5 sm:p-10">
        <h2 id={`${id}-title`} className="max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
