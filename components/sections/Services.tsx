"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { services } from "@/lib/data/services";

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <SectionHeader
          title="Nuestros Servicios"
          subtitle="Ofrecemos soluciones completas en diseño 3D personalizado para satisfacer todas tus necesidades"
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              gradientColor={service.color}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button href="#contacto" variant="primary" size="lg">
            Solicitar Información
          </Button>
        </div>
      </div>
    </section>
  );
}
