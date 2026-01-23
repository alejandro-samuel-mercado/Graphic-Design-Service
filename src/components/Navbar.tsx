"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Menu variants for staggering animations
  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
        staggerDirection: -1,
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0 },
  };

  return (
    <>
      <nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-black/60 border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-black text-2xl tracking-widest relative z-50 bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            LUCAS<span className="text-cyan-400">.</span>MORA
          </span>
          
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative z-50 p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <div className="space-y-1.5 w-7">
              <motion.span
                animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white origin-center"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-full bg-white"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white origin-center"
              />
            </div>
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-widest">
            {["Inicio", "Servicios", "Reel", "Proyectos", "Contacto"].map((i) => (
              <li key={i}>
                <a
                  href={`#${i.toLowerCase()}`}
                  className="hover:text-cyan-400 transition-colors duration-300 relative group py-2"
                >
                  {i}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center md:hidden"
          >
            <ul className="flex flex-col gap-8 text-center">
              {["Inicio", "Servicios", "Reel", "Proyectos", "Contacto"].map(
                (i) => (
                  <motion.li key={i} variants={itemVariants}>
                    <a
                      href={`#${i.toLowerCase()}`}
                      onClick={() => setOpen(false)}
                      className="text-4xl font-black uppercase tracking-tighter hover:text-cyan-400 transition-colors duration-300"
                    >
                      {i}
                    </a>
                  </motion.li>
                ),
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
