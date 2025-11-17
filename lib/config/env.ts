/**
 * Configuración de variables de entorno
 * Abstracción para acceder a variables de entorno de manera centralizada
 * Proporciona valores por defecto y validación
 */

/**
 * Configuración de WhatsApp
 */
export const whatsappConfig = {
  number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573000000000",
  defaultMessage:
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hola! Me interesa conocer más sobre los diseños 3D personalizados de Wintronic",
} as const;

/**
 * Configuración de contacto
 */
export const contactConfig = {
  phone: process.env.NEXT_PUBLIC_PHONE || "+57 300 000 0000",
  email: process.env.NEXT_PUBLIC_EMAIL || "info@wintronic.com",
  location: process.env.NEXT_PUBLIC_LOCATION || "Colombia",
} as const;

/**
 * Configuración de DatoCMS
 */
export const datocmsConfig = {
  apiToken: process.env.DATOCMS_API_TOKEN || "",
  environment: process.env.DATOCMS_ENVIRONMENT || "main",
  previewMode: process.env.NEXT_PUBLIC_PREVIEW_MODE === "true",
} as const;

/**
 * Configuración del sitio
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Wintronic",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://wintronic.com",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Empresa especializada en diseño 3D personalizado en Colombia",
} as const;

/**
 * Configuración de analytics (preparado para futuro)
 */
export const analyticsConfig = {
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || "",
  facebookPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID || "",
} as const;

/**
 * Helper para verificar si estamos en modo desarrollo
 */
export const isDevelopment = process.env.NODE_ENV === "development";

/**
 * Helper para verificar si estamos en producción
 */
export const isProduction = process.env.NODE_ENV === "production";

/**
 * Helper para obtener la URL base
 */
export const getBaseUrl = (): string => {
  if (isProduction) {
    return siteConfig.url;
  }
  return "http://localhost:3000";
};

/**
 * Validar que las variables de entorno necesarias estén configuradas
 */
export const validateEnv = (): { valid: boolean; missing: string[] } => {
  const requiredEnvVars: { key: string; value: string }[] = [
    // Agregar variables requeridas aquí cuando sea necesario
    // { key: "DATOCMS_API_TOKEN", value: datocmsConfig.apiToken },
  ];

  const missing = requiredEnvVars
    .filter(({ value }) => !value)
    .map(({ key }) => key);

  return {
    valid: missing.length === 0,
    missing,
  };
};
