/**
 * Tipos centralizados de la aplicación
 * Exporta todas las interfaces y tipos de TypeScript
 */

// Re-exportar tipos de datos
export type { Service } from "@/lib/data/services";
export type { PortfolioItem, PortfolioCategory } from "@/lib/data/portfolio";

// Re-exportar tipos de componentes
export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
} from "@/components/ui/Button";

export type {
  ServiceCardProps,
  PortfolioCardProps,
  GenericCardProps,
  InfoCardProps,
} from "@/components/ui/Card";

export type { SectionHeaderProps } from "@/components/ui/SectionHeader";

// Re-exportar tipos de hooks
export type { ScrollDirection } from "@/lib/hooks/useScrollState";

// Re-exportar tipos de providers
export type { CMSProvider } from "@/lib/providers/cms.provider";

/**
 * Tipos de navegación
 */
export interface NavLink {
  href: string;
  label: string;
}

/**
 * Tipos de contacto
 */
export interface ContactInfo {
  phone: {
    number: string;
    raw: string;
    link: string;
  };
  whatsapp: {
    number: string;
    raw: string;
    link: string;
    defaultMessage: string;
  };
  email: {
    address: string;
    link: string;
  };
  location: {
    city: string;
    fullAddress: string;
  };
}

/**
 * Tipos de información de la empresa
 */
export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  fullDescription: string;
  yearFounded: number;
  country: string;
}

/**
 * Tipos de estadísticas
 */
export interface CompanyStats {
  projectsCompleted: string;
  customization: string;
  support: string;
  yearsExperience: string;
  satisfiedClients: string;
}

/**
 * Tipos de formulario de contacto
 */
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Tipos de horarios de atención
 */
export interface BusinessHours {
  weekdays: {
    label: string;
    hours: string;
  };
  saturday: {
    label: string;
    hours: string;
  };
  sunday: {
    label: string;
    hours: string;
  };
}

/**
 * Tipos de configuración del sitio
 */
export interface SiteConfig {
  name: string;
  url: string;
  description: string;
}

/**
 * Tipos de metadata para SEO
 */
export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonical?: string;
}

/**
 * Utility types
 */
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;
