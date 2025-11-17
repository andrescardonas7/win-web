"use client";

import { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACT_INFO, BUSINESS_HOURS } from "@/lib/constants";
import SectionHeader from "@/components/ui/SectionHeader";
import { InfoCard } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se implementará la lógica de envío
    console.log("Form submitted:", formData);
    alert("Formulario enviado! Nos pondremos en contacto contigo pronto.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Teléfono",
      content: CONTACT_INFO.phone.number,
      link: CONTACT_INFO.phone.link,
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      content: CONTACT_INFO.whatsapp.number,
      link: CONTACT_INFO.whatsapp.link,
    },
    {
      icon: FaEnvelope,
      title: "Email",
      content: CONTACT_INFO.email.address,
      link: CONTACT_INFO.email.link,
    },
    {
      icon: FaMapMarkerAlt,
      title: "Ubicación",
      content: CONTACT_INFO.location.city,
      link: "#",
    },
  ];

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <SectionHeader
          title="Contáctanos"
          subtitle="¿Tienes un proyecto en mente? Hablemos y hagámoslo realidad"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Información de Contacto</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Estamos aquí para ayudarte. Contáctanos a través de cualquiera de estos medios
              y te responderemos lo antes posible.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <InfoCard
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  content={item.content}
                  link={item.link}
                />
              ))}
            </div>

            {/* Working Hours */}
            <div className="mt-8 p-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl">
              <h4 className="font-bold text-gray-900 mb-4">Horario de Atención</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between">
                  <span>{BUSINESS_HOURS.weekdays.label}:</span>
                  <span className="font-semibold">{BUSINESS_HOURS.weekdays.hours}</span>
                </li>
                <li className="flex justify-between">
                  <span>{BUSINESS_HOURS.saturday.label}:</span>
                  <span className="font-semibold">{BUSINESS_HOURS.saturday.hours}</span>
                </li>
                <li className="flex justify-between">
                  <span>{BUSINESS_HOURS.sunday.label}:</span>
                  <span className="font-semibold">{BUSINESS_HOURS.sunday.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Envíanos un Mensaje</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="+57 300 000 0000"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none transition resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
              >
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
