import Image from "next/image";

export default function Portfolio() {
  const works = [
    {
      title: "Zest & Roast",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    },
    {
      title: "Nexus App",
      img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb",
    },
    {
      title: "Cyber Scapes",
      img: "https://images.unsplash.com/photo-1605379399642-870262d3d051",
    },
  ];

  return (
    <section id="proyectos" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 md:mb-24 uppercase tracking-tighter">
          Trabajos <span className="text-purple-500">Recientes</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {works.map((w) => (
            <div
              key={w.title}
              className="group relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10"
            >
              <Image
                src={w.img}
                alt={w.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-purple-400 font-bold text-xs uppercase tracking-widest mb-2 transform md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  Proyecto
                </span>
                <h3 className="text-2xl font-bold transform md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {w.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
