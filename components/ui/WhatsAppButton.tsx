"use client";

import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  // Mostrar el botón después de hacer scroll
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573000000000";
  const message = encodeURIComponent(
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hola! Me interesa conocer más sobre los diseños 3D personalizados de Wintronic"
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <>
      {/* Botón de WhatsApp flotante */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-100 translate-y-0"
        }`}
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />

        {/* Animación de pulso */}
        <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
      </a>

      {/* Tooltip opcional */}
      <div className="fixed bottom-6 right-24 z-40 hidden lg:block">
        <div className={`bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap transition-all duration-300 ${
          isVisible ? "opacity-0 pointer-events-none" : "opacity-0 pointer-events-none"
        }`}>
          ¿Necesitas ayuda? Escríbenos
          <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-gray-900"></div>
        </div>
      </div>
    </>
  );
}
