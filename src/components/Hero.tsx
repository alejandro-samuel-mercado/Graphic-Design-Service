"use client"
import { motion } from "framer-motion";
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
      <div className="relative z-10 max-w-4xl px-6 pt-20">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black uppercase leading-tight tracking-tight">
            Diseño que <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">impacta</span>
          </h1>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 md:mt-8 text-base md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed"
        >
          Branding, animación y experiencias digitales de alto nivel para marcas ambiciosas
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="#proyectos"
            className="inline-block mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition shadow-lg shadow-cyan-500/20"
          >
            Ver Portfolio
          </a>
        </motion.div>
      </div>
    </section>
  );
}
