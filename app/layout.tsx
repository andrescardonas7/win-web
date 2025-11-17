import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Wintronic - Diseños 3D Personalizados | Colombia",
  description: "Empresa especializada en diseño 3D personalizado. Creamos medallas, trofeos y diseños únicos en Colombia. Calidad y creatividad en cada proyecto.",
  keywords: ["diseño 3D", "medallas personalizadas", "trofeos", "diseño 3D Colombia", "impresión 3D", "modelos 3D"],
  authors: [{ name: "Wintronic" }],
  openGraph: {
    title: "Wintronic - Diseños 3D Personalizados",
    description: "Empresa especializada en diseño 3D personalizado en Colombia",
    type: "website",
    locale: "es_CO",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className={inter.className}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
