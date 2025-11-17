"use client";

import { FaArrowDown } from "react-icons/fa";
import { COMPANY_STATS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white overflow-hidden"
    >
      {/* Patrón de fondo animado */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
            🏆 Líderes en Diseño 3D Personalizado
          </div>

          {/* Título principal */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight">
            Transformamos tus Ideas en
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
              Diseños 3D Únicos
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Creamos medallas, trofeos y diseños 3D personalizados de alta calidad en Colombia.
            Tu imaginación, nuestra especialidad.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button href="#contacto" variant="primary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100 shadow-xl">
              Solicitar Cotización
            </Button>
            <Button href="#portafolio" variant="outline" size="lg">
              Ver Portafolio
            </Button>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold mb-2">{COMPANY_STATS.projectsCompleted}</div>
              <div className="text-gray-200">Proyectos Completados</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{COMPANY_STATS.customization}</div>
              <div className="text-gray-200">Personalizado</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{COMPANY_STATS.support}</div>
              <div className="text-gray-200">Atención</div>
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
