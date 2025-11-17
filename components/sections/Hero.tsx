"use client";

import Link from "next/link";
import { FaArrowDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-800 via-primary-700 to-primary-500 text-white overflow-hidden"
    >
      {/* Patrón de hexágonos tecnológicos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute right-0 top-1/4 w-1/3 h-1/3" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolygon points='50,10 90,30 90,70 50,90 10,70 10,30' fill='%235fa8d3' fill-opacity='0.3'/%3E%3Cpolygon points='30,5 55,18 55,44 30,57 5,44 5,18' fill='%237eb6d9' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px',
          backgroundRepeat: 'repeat',
        }}></div>
      </div>

      {/* Elementos decorativos tecnológicos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-accent-cyan/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-24 h-24 border-2 border-secondary-600/30 rotate-45"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-accent-light/20"></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-secondary-700/30 to-accent-purple/30 backdrop-blur-sm rounded-full text-sm font-medium border border-accent-light/30 shadow-lg">
            Líderes en Diseño 3D Personalizado
          </div>

          {/* Título principal */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight drop-shadow-lg">
            Creamos lo que imaginas,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-accent-cyan to-white mt-2">
              lo imprimimos en 3D
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl mb-10 text-accent-light/90 max-w-2xl mx-auto font-medium">
            Diseños 3D personalizados de alta calidad en Colombia.
            <span className="block mt-2 text-white">Tu imaginación, nuestra especialidad.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="#contacto"
              className="bg-gradient-to-r from-accent-cyan to-primary-500 text-white px-8 py-4 rounded-full font-bold hover:from-accent-light hover:to-accent-cyan transition-all transform hover:scale-105 shadow-2xl border-2 border-white/20"
            >
              EMPIEZA TU DISEÑO
            </Link>
            <Link
              href="#portafolio"
              className="border-2 border-accent-light text-accent-light px-8 py-4 rounded-full font-bold hover:bg-accent-light hover:text-primary-800 transition-all transform hover:scale-105 shadow-xl"
            >
              Ver Catálogo
            </Link>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-accent-light/20 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-accent-cyan">500+</div>
              <div className="text-accent-light/90 font-medium">Proyectos Completados</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-accent-light/20 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-accent-cyan">100%</div>
              <div className="text-accent-light/90 font-medium">Personalizado</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-accent-light/20 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-accent-cyan">24/7</div>
              <div className="text-accent-light/90 font-medium">Atención</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <FaArrowDown className="text-white text-2xl" />
      </div>
    </section>
  );
}
