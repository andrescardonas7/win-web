/**
 * Sistema de Diseño - Abstracciones de estilos
 * Elimina dependencias directas de Tailwind en componentes
 * Facilita cambios globales de diseño desde un solo lugar
 */

// ========================================
// COLORES Y GRADIENTES
// ========================================

export const colors = {
  primary: {
    50: "primary-50",
    100: "primary-100",
    600: "primary-600",
    700: "primary-700",
  },
  secondary: {
    50: "secondary-50",
    600: "secondary-600",
    700: "secondary-700",
  },
  gray: {
    50: "gray-50",
    100: "gray-100",
    200: "gray-200",
    400: "gray-400",
    600: "gray-600",
    700: "gray-700",
    800: "gray-800",
    900: "gray-900",
  },
} as const;

export const gradients = {
  primary: "bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600",
  primaryLight: "bg-gradient-to-br from-primary-50 to-secondary-50",
  grayLight: "bg-gradient-to-br from-gray-50 to-gray-100",
  overlayDark: "bg-gradient-to-t from-black/80 via-black/40 to-transparent",

  // Gradientes de servicios/iconos
  yellow: "from-yellow-400 to-yellow-600",
  blue: "from-blue-400 to-blue-600",
  purple: "from-purple-400 to-purple-600",
  green: "from-green-400 to-green-600",
  pink: "from-pink-400 to-pink-600",
  orange: "from-orange-400 to-orange-600",
} as const;

// ========================================
// TIPOGRAFÍA
// ========================================

export const typography = {
  heading: {
    h1: "text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight",
    h2: "text-4xl md:text-5xl font-bold font-heading",
    h3: "text-2xl md:text-3xl font-bold font-heading",
    h4: "text-xl font-bold font-heading",
  },
  body: {
    large: "text-xl md:text-2xl",
    medium: "text-lg",
    normal: "text-base",
    small: "text-sm",
  },
  text: {
    primary: "text-gray-900",
    secondary: "text-gray-600",
    tertiary: "text-gray-400",
    white: "text-white",
    light: "text-gray-100",
  },
} as const;

// ========================================
// ESPACIADO Y TAMAÑOS
// ========================================

export const spacing = {
  section: {
    padding: "py-20",
    paddingLarge: "py-24",
    paddingSmall: "py-16",
  },
  container: "container mx-auto px-4",
  gap: {
    small: "gap-4",
    medium: "gap-8",
    large: "gap-12",
  },
} as const;

export const borderRadius = {
  small: "rounded-lg",
  medium: "rounded-xl",
  large: "rounded-2xl",
  full: "rounded-full",
} as const;

// ========================================
// SOMBRAS Y EFECTOS
// ========================================

export const shadows = {
  small: "shadow-md",
  medium: "shadow-lg",
  large: "shadow-xl",
  "2xl": "shadow-2xl",
  hover: {
    medium: "hover:shadow-2xl",
    large: "hover:shadow-xl",
  },
} as const;

export const effects = {
  transition: {
    default: "transition-all duration-300",
    fast: "transition-all duration-150",
    slow: "transition-all duration-500",
  },
  hover: {
    scale: "hover:scale-105",
    scaleSmall: "hover:scale-110",
    lift: "hover:-translate-y-2",
  },
  backdrop: "backdrop-blur-sm",
} as const;

// ========================================
// COMPONENTES COMPUESTOS
// ========================================

/**
 * Estilos para tarjetas (cards)
 */
export const card = {
  base: `bg-white ${borderRadius.large} ${shadows.medium}`,
  hover: `${effects.hover.lift} ${effects.transition.default} ${shadows.hover.medium}`,
  padding: {
    small: "p-4",
    medium: "p-6",
    large: "p-8",
  },
} as const;

/**
 * Estilos para botones
 */
export const button = {
  base: `${borderRadius.full} font-semibold ${effects.transition.default} transform ${effects.hover.scale} inline-block text-center`,
  variant: {
    primary: `bg-primary-600 text-white hover:bg-primary-700 ${shadows.medium} ${shadows.hover.large}`,
    secondary: `bg-secondary-600 text-white hover:bg-secondary-700 ${shadows.medium} ${shadows.hover.large}`,
    outline: "border-2 border-white text-white hover:bg-white hover:text-primary-600",
    ghost: "text-primary-600 hover:bg-primary-50",
  },
  size: {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  },
} as const;

/**
 * Estilos para inputs de formulario
 */
export const input = {
  base: `w-full px-4 py-3 ${borderRadius.small} border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none transition`,
  textarea: `resize-none`,
  label: `block text-sm font-semibold ${typography.text.primary} mb-2`,
} as const;

/**
 * Estilos para iconos
 */
export const icon = {
  container: {
    small: "w-10 h-10",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  },
  size: {
    small: "text-lg",
    medium: "text-xl",
    large: "text-3xl",
  },
} as const;

/**
 * Estilos para grids
 */
export const grid = {
  responsive: {
    twoCol: "grid grid-cols-1 lg:grid-cols-2",
    threeCol: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    fourCol: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  },
} as const;

// ========================================
// UTILIDADES
// ========================================

/**
 * Combinar clases de manera segura
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(" ");
};

/**
 * Obtener clase de gradiente por nombre
 */
export const getGradient = (name: keyof typeof gradients): string => {
  return gradients[name];
};
