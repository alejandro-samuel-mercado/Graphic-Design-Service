export default function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-32 bg-neutral-950">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-8 md:mb-10 uppercase tracking-tight">
          Contacto
        </h2>
        <form className="grid gap-4 md:gap-6">
          <input
            className="p-4 rounded bg-neutral-900 border border-white/10 focus:border-cyan-400 outline-none transition-colors"
            placeholder="Nombre"
          />
          <input
            className="p-4 rounded bg-neutral-900 border border-white/10 focus:border-cyan-400 outline-none transition-colors"
            placeholder="Email"
          />
          <textarea
            className="p-4 rounded bg-neutral-900 border border-white/10 focus:border-cyan-400 outline-none transition-colors resize-none"
            rows={4}
            placeholder="Mensaje"
          />
          <button className="mt-4 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 active:scale-95 transition-transform">
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
