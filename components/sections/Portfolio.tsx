"use client";

import { useState } from "react";

// Datos de ejemplo - estos serán reemplazados por DatoCMS
const portfolioItems = [
  {
    id: 1,
    title: "Medalla Corporativa Premium",
    category: "medallas",
    image: "https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Medalla+1",
    description: "Medalla personalizada para evento corporativo",
  },
  {
    id: 2,
    title: "Trofeo Deportivo Elite",
    category: "trofeos",
    image: "https://via.placeholder.com/600x400/a855f7/ffffff?text=Trofeo+1",
    description: "Trofeo para campeonato regional",
  },
  {
    id: 3,
    title: "Diseño 3D Arquitectónico",
    category: "diseños",
    image: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Dise%C3%B1o+1",
    description: "Modelo 3D de edificio comercial",
  },
  {
    id: 4,
    title: "Medalla Académica",
    category: "medallas",
    image: "https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Medalla+2",
    description: "Medalla de honor para graduación",
  },
  {
    id: 5,
    title: "Trofeo Personalizado",
    category: "trofeos",
    image: "https://via.placeholder.com/600x400/a855f7/ffffff?text=Trofeo+2",
    description: "Trofeo único para evento especial",
  },
  {
    id: 6,
    title: "Figura Decorativa 3D",
    category: "diseños",
    image: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Dise%C3%B1o+2",
    description: "Escultura personalizada para hogar",
  },
];

const categories = [
  { id: "todos", label: "Todos" },
  { id: "medallas", label: "Medallas" },
  { id: "trofeos", label: "Trofeos" },
  { id: "diseños", label: "Diseños 3D" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("todos");

  const filteredItems = activeCategory === "todos"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portafolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-gray-900">
            Nuestro Portafolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explora algunos de nuestros proyectos más destacados
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? "bg-primary-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-200 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note about CMS */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 italic">
            Las imágenes son placeholders. Se reemplazarán con contenido de DatoCMS
          </p>
        </div>
      </div>
    </section>
  );
}
