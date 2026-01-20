export default function Reel() {
  return (
    <section id="reel" className="py-32 bg-neutral-950">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-10">Showreel</h2>
        <video
          controls
          className="rounded-2xl shadow-2xl border border-white/10"
          poster="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
        >
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
        </video>
      </div>
    </section>
  );
}
