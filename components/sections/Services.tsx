"use client";

import { FaTrophy, FaMedal, FaCube, FaPrint, FaPalette, FaRocket } from "react-icons/fa";

const services = [
  {
    icon: FaTrophy,
    title: "Trofeos Personalizados",
    description: "Trofeos únicos y personalizados que destacan logros especiales. Diseños exclusivos para cada ocasión.",
    color: "from-primary-500 to-primary-700",
  },
  {
    icon: FaCube,
    title: "Llaveros Únicos",
    description: "Llaveros 3D personalizados con diseños creativos. Perfectos para regalos corporativos o personales.",
    color: "from-secondary-400 to-secondary-600",
  },
  {
    icon: FaPalette,
    title: "Decoración para el Hogar",
    description: "Piezas decorativas únicas para tu hogar. Desde esculturas hasta elementos funcionales con estilo.",
    color: "from-accent-medium to-accent-dark",
  },
  {
    icon: FaRocket,
    title: "Accesorios Funcionales",
    description: "Accesorios prácticos y personalizados. Combinamos funcionalidad con diseño innovador en 3D.",
    color: "from-primary-600 to-secondary-600",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-800">
            LO QUE PODEMOS CREAR PARA TI
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Soluciones completas en diseño 3D personalizado para satisfacer todas tus necesidades
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
