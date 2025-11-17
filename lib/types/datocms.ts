/**
 * TypeScript types for DatoCMS data structures
 */

export interface ResponsiveImage {
  srcSet: string;
  webpSrcSet: string;
  sizes: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  alt: string | null;
  title: string | null;
  base64: string;
}

export interface Image {
  url: string;
  alt: string | null;
  responsiveImage?: ResponsiveImage;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: 'medallas' | 'trofeos' | 'diseños';
  image: Image;
  createdAt: string;
}

export interface SocialMedia {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
}

export interface CompanyInfo {
  name: string;
  description: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  socialMedia: SocialMedia;
  logo: Image;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}
