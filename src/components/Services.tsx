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
    <section id="servicios" className="py-20 md:py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 md:mb-24 uppercase tracking-tighter">
          Nuestros <span className="text-cyan-400">Servicios</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {items.map((i, index) => (
            <div
              key={i.title}
              className="group p-8 md:p-10 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-cyan-400/50 hover:bg-neutral-900 transition-all duration-500 hover:-translate-y-2 cursor-default"
            >
              <div className="h-12 w-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-cyan-400 font-bold text-xl">{index + 1}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                {i.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed text-sm md:text-base">
                {i.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
