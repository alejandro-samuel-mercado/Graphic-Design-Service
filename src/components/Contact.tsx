export default function Contact() {
  return (
    <section id="contacto" className="py-32 bg-neutral-950">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-10">Contacto</h2>
        <form className="grid gap-6">
          <input
            className="p-4 rounded bg-neutral-900 border border-white/10"
            placeholder="Nombre"
          />
          <input
            className="p-4 rounded bg-neutral-900 border border-white/10"
            placeholder="Email"
          />
          <textarea
            className="p-4 rounded bg-neutral-900 border border-white/10"
            rows={4}
            placeholder="Mensaje"
          />
          <button className="mt-4 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold">
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
