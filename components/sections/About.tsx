"use client";

import { FaCheckCircle, FaAward, FaUsers, FaLightbulb } from "react-icons/fa";

const features = [
  {
    icon: FaAward,
    title: "Experiencia Comprobada",
    description: "Años de experiencia creando diseños 3D de alta calidad",
  },
  {
    icon: FaUsers,
    title: "Equipo Profesional",
    description: "Diseñadores expertos comprometidos con tu proyecto",
  },
  {
    icon: FaLightbulb,
    title: "Innovación Constante",
    description: "Utilizamos la última tecnología en diseño e impresión 3D",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-accent-light/30 to-accent-medium/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-primary-800">
              NOSOTROS
            </h2>
            <p className="text-lg text-secondary-700 mb-6 leading-relaxed">
              Somos una empresa colombiana especializada en el diseño y fabricación de productos 3D personalizados.
              Nos apasiona transformar ideas en realidad, creando trofeos, llaveros, decoración y accesorios únicos.
            </p>
            <p className="text-lg text-secondary-700 mb-8 leading-relaxed">
              Con tecnología de última generación y un equipo de diseñadores altamente capacitados, garantizamos
              productos de la más alta calidad que superan las expectativas de nuestros clientes.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-200 flex items-center justify-center">
                    <feature.icon className="text-primary-700 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-800 mb-2">{feature.title}</h3>
                    <p className="text-secondary-700">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-primary-100">
              <h3 className="text-2xl font-bold mb-4 text-primary-800">Nuestros Valores</h3>
              <ul className="space-y-3">
                {["Calidad Premium", "Atención Personalizada", "Entregas Puntuales", "Innovación Continua"].map((value, index) => (
                  <li key={index} className="flex items-center gap-3 text-secondary-700">
                    <FaCheckCircle className="text-primary-600 flex-shrink-0" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Image/Visual */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://via.placeholder.com/600x700/0ea5e9/ffffff?text=Wintronic+Studio"
                alt="Wintronic Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-800/50 to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-primary-100">
              <div className="text-4xl font-bold text-primary-800 mb-2">5+</div>
              <div className="text-secondary-700">Años de Experiencia</div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-primary-100">
              <div className="text-4xl font-bold text-secondary-600 mb-2">500+</div>
              <div className="text-secondary-700">Clientes Satisfechos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
