import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
    >
      <Image
        src="/images/header-image.jpg"
        alt="Diseño creativo"
        fill
        priority
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />
      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight">
          Diseño que <span className="text-cyan-400">impacta</span>
        </h1>
        <p className="mt-6 text-lg text-neutral-300">
          Branding, animación y experiencias digitales de alto nivel
        </p>
        <a
          href="#proyectos"
          className="inline-block mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition"
        >
          Ver Portfolio
        </a>
      </div>
    </section>
  );
}
