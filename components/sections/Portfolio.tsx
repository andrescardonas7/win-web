"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { PortfolioCard } from "@/components/ui/Card";
import { portfolioItems, portfolioCategories, filterByCategory } from "@/lib/data/portfolio";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("todos");

  const filteredItems = filterByCategory(portfolioItems, activeCategory);

  return (
    <section id="portafolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <SectionHeader
          title="Nuestro Portafolio"
          subtitle="Explora algunos de nuestros proyectos más destacados"
          className="mb-12"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {portfolioCategories.map((category) => (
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
            <PortfolioCard
              key={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              category={item.category}
            />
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
