import { ReactNode } from "react";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string | ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
  badge?: string;
}

/**
 * Componente reutilizable para encabezados de secciones
 * Elimina duplicación del patrón título + subtítulo usado en todas las secciones
 */
export default function SectionHeader({
  title,
  subtitle,
  align = "center",
  className = "",
  badge,
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const containerAlignment = {
    left: "",
    center: "mx-auto",
    right: "ml-auto",
  };

  return (
    <div className={`mb-16 ${alignmentClasses[align]} ${className}`}>
      {/* Badge opcional */}
      {badge && (
        <div className={`mb-4 ${align === "center" ? "flex justify-center" : ""}`}>
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold">
            {badge}
          </span>
        </div>
      )}

      {/* Título */}
      <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-gray-900">
        {title}
      </h2>

      {/* Subtítulo */}
      {subtitle && (
        <div className={`text-xl text-gray-600 max-w-2xl ${containerAlignment[align]}`}>
          {typeof subtitle === "string" ? <p>{subtitle}</p> : subtitle}
        </div>
      )}
    </div>
  );
}

/**
 * Variante de SectionHeader para secciones con fondo oscuro
 */
export function SectionHeaderLight({
  title,
  subtitle,
  align = "center",
  className = "",
  badge,
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const containerAlignment = {
    left: "",
    center: "mx-auto",
    right: "ml-auto",
  };

  return (
    <div className={`mb-16 ${alignmentClasses[align]} ${className}`}>
      {badge && (
        <div className={`mb-4 ${align === "center" ? "flex justify-center" : ""}`}>
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-semibold">
            {badge}
          </span>
        </div>
      )}

      <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white">
        {title}
      </h2>

      {subtitle && (
        <div className={`text-xl text-gray-100 max-w-2xl ${containerAlignment[align]}`}>
          {typeof subtitle === "string" ? <p>{subtitle}</p> : subtitle}
        </div>
      )}
    </div>
  );
}
