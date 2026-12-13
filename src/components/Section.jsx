export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-6 py-16">
      <h2 className="mb-8 font-display text-3xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}
