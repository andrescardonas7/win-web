import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    empresa: [
      { label: "Sobre Nosotros", href: "#nosotros" },
      { label: "Servicios", href: "#servicios" },
      { label: "Portafolio", href: "#portafolio" },
      { label: "Contacto", href: "#contacto" },
    ],
    servicios: [
      { label: "Trofeos Personalizados", href: "#servicios" },
      { label: "Llaveros Únicos", href: "#servicios" },
      { label: "Decoración para el Hogar", href: "#servicios" },
      { label: "Accesorios Funcionales", href: "#servicios" },
    ],
    legal: [
      { label: "Política de Privacidad", href: "#" },
      { label: "Términos y Condiciones", href: "#" },
      { label: "Política de Cookies", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: FaFacebook, href: "#", label: "Facebook" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
    { icon: FaWhatsapp, href: "https://wa.me/573000000000", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block mb-4 hover:opacity-90 transition-opacity">
              <Image
                src="/logo.jpg"
                alt="WIN-TRONIC Logo"
                width={180}
                height={60}
                className="h-14 w-auto object-contain brightness-110"
                quality={95}
              />
            </Link>
            <p className="text-accent-light mb-6">
              Creamos lo que imaginas, lo imprimimos en 3D. Especialistas en trofeos,
              llaveros, decoración y accesorios personalizados en Colombia.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-accent-light hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-accent-light hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Mantente Informado</h4>
            <p className="text-accent-light mb-4 text-sm">
              Suscríbete para recibir novedades y ofertas especiales
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Tu email"
                className="w-full px-4 py-2 rounded-lg bg-primary-800 border border-primary-700 focus:border-accent-light focus:ring-2 focus:ring-accent-light/20 outline-none transition text-white placeholder-accent-light/50"
              />
              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Suscribirse
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-accent-light text-sm text-center md:text-left">
              © {currentYear} Wintronic. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {footerLinks.legal.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-accent-light hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
