"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full backdrop-blur bg-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-black text-xl tracking-widest">
          LUCAS<span className="text-cyan-400">.</span>MORA
        </span>
        <button onClick={() => setOpen(!open)} className="md:hidden">
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-white" />
            <span className="block w-6 h-0.5 bg-white" />
            <span className="block w-6 h-0.5 bg-white" />
          </div>
        </button>
        <ul className="hidden md:flex gap-8 text-sm uppercase font-semibold">
          {["Inicio", "Servicios", "Reel", "Proyectos", "Contacto"].map((i) => (
            <li key={i} className="hover:text-cyan-400 transition">
              <a href={`#${i.toLowerCase()}`}>{i}</a>
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <div className="md:hidden bg-black/90 px-6 pb-6">
          <ul className="flex flex-col gap-4">
            {["Inicio", "Servicios", "Reel", "Proyectos", "Contacto"].map(
              (i) => (
                <li key={i}>
                  <a
                    href={`#${i.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                  >
                    {i}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}
