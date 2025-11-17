"use client";

import { FaTrophy, FaMedal, FaCube, FaPrint, FaPalette, FaRocket } from "react-icons/fa";

const services = [
  {
    icon: FaMedal,
    title: "Medallas Personalizadas",
    description: "Diseñamos medallas únicas para eventos deportivos, académicos y corporativos con acabados de alta calidad.",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: FaTrophy,
    title: "Trofeos a Medida",
    description: "Trofeos personalizados que destacan logros especiales. Diseños únicos que reflejan la importancia del momento.",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: FaCube,
    title: "Modelado 3D",
    description: "Creamos modelos 3D detallados para cualquier proyecto. Desde prototipos hasta piezas decorativas.",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: FaPrint,
    title: "Impresión 3D",
    description: "Materializamos tus diseños con tecnología de impresión 3D de última generación y materiales premium.",
    color: "from-green-400 to-green-600",
  },
  {
    icon: FaPalette,
    title: "Diseño Personalizado",
    description: "Trabajamos contigo para crear diseños únicos que representen perfectamente tu visión y marca.",
    color: "from-pink-400 to-pink-600",
  },
  {
    icon: FaRocket,
    title: "Entrega Rápida",
    description: "Procesos optimizados para entregas rápidas sin comprometer la calidad. Envíos a todo Colombia.",
    color: "from-orange-400 to-orange-600",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-gray-900">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos soluciones completas en diseño 3D personalizado para satisfacer todas tus necesidades
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white text-3xl" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Learn more link */}
              <button className="mt-6 text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center group-hover:gap-2 gap-1">
                Más información
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contacto"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Solicitar Información
          </a>
        </div>
      </div>
    </section>
  );
}
