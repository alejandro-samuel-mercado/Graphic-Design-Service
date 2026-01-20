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
    <section id="proyectos" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-20">
          Trabajos Recientes
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {works.map((w) => (
            <div
              key={w.title}
              className="group relative h-96 rounded-xl overflow-hidden"
            >
              <Image
                src={w.img}
                alt={w.title}
                fill
                className="object-cover group-hover:scale-110 transition"
              />
              <div className="absolute inset-0 bg-black/60 flex items-end p-6 opacity-0 group-hover:opacity-100 transition">
                <h3 className="text-xl font-bold">{w.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
