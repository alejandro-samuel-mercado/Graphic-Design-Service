export default function Services() {
  const items = [
    {
      title: "Branding",
      text: "Identidades visuales sólidas y memorables",
    },
    {
      title: "Motion Graphics",
      text: "Animaciones que cuentan historias",
    },
    {
      title: "UI / UX",
      text: "Interfaces modernas y funcionales",
    },
  ];

  return (
    <section id="servicios" className="py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-20">Servicios</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {items.map((i) => (
            <div
              key={i.title}
              className="p-10 rounded-2xl bg-neutral-900 border border-white/10 hover:border-cyan-400 hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold mb-4">{i.title}</h3>
              <p className="text-neutral-400">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
