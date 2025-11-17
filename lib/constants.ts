/**
 * Constantes centralizadas de la aplicación
 * Este archivo elimina la duplicación de datos a través del proyecto
 */

// Información de contacto
export const CONTACT_INFO = {
  phone: {
    number: "+57 300 000 0000",
    raw: "573000000000",
    link: "tel:+573000000000",
  },
  whatsapp: {
    number: "+57 300 000 0000",
    raw: "573000000000",
    link: "https://wa.me/573000000000",
    defaultMessage: "Hola! Me interesa conocer más sobre los diseños 3D personalizados de Wintronic",
  },
  email: {
    address: "info@wintronic.com",
    link: "mailto:info@wintronic.com",
  },
  location: {
    city: "Colombia",
    fullAddress: "Colombia",
  },
} as const;

// Links de navegación
export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
] as const;

// Links del footer
export const FOOTER_LINKS = {
  empresa: [
    { label: "Sobre Nosotros", href: "#nosotros" },
    { label: "Servicios", href: "#servicios" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Contacto", href: "#contacto" },
  ],
  servicios: [
    { label: "Medallas Personalizadas", href: "#servicios" },
    { label: "Trofeos a Medida", href: "#servicios" },
    { label: "Modelado 3D", href: "#servicios" },
    { label: "Impresión 3D", href: "#servicios" },
  ],
  legal: [
    { label: "Política de Privacidad", href: "#" },
    { label: "Términos y Condiciones", href: "#" },
    { label: "Política de Cookies", href: "#" },
  ],
} as const;

// Links de redes sociales
export const SOCIAL_LINKS = [
  { name: "Facebook", href: "#", icon: "FaFacebook" },
  { name: "Instagram", href: "#", icon: "FaInstagram" },
  { name: "Twitter", href: "#", icon: "FaTwitter" },
  { name: "LinkedIn", href: "#", icon: "FaLinkedin" },
  {
    name: "WhatsApp",
    href: "https://wa.me/573000000000",
    icon: "FaWhatsapp"
  },
] as const;

// Información de la empresa
export const COMPANY_INFO = {
  name: "Wintronic",
  tagline: "Transformando ideas en diseños 3D únicos",
  description: "Transformando ideas en diseños 3D únicos. Especialistas en medallas, trofeos y diseños personalizados en Colombia.",
  fullDescription: "Somos una empresa colombiana especializada en el diseño y fabricación de productos 3D personalizados. Nos apasiona transformar ideas en realidad, creando medallas, trofeos y diseños únicos que celebran logros y momentos especiales.",
  yearFounded: 2019,
  country: "Colombia",
} as const;

// Horarios de atención
export const BUSINESS_HOURS = {
  weekdays: {
    label: "Lunes - Viernes",
    hours: "8:00 AM - 6:00 PM",
  },
  saturday: {
    label: "Sábados",
    hours: "9:00 AM - 1:00 PM",
  },
  sunday: {
    label: "Domingos",
    hours: "Cerrado",
  },
} as const;

// Estadísticas de la empresa
export const COMPANY_STATS = {
  projectsCompleted: "500+",
  customization: "100%",
  support: "24/7",
  yearsExperience: "5+",
  satisfiedClients: "500+",
} as const;

// Valores de la empresa
export const COMPANY_VALUES = [
  "Calidad Premium",
  "Atención Personalizada",
  "Entregas Puntuales",
  "Innovación Continua",
] as const;

// Utilidades para generar URLs
export const generateWhatsAppUrl = (
  phoneNumber: string = CONTACT_INFO.whatsapp.raw,
  message: string = CONTACT_INFO.whatsapp.defaultMessage
): string => {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};
