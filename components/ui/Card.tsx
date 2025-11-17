import { ReactNode } from "react";
import { IconType } from "react-icons";

export interface ServiceCardProps {
  icon: IconType;
  title: string;
  description: string;
  gradientColor: string;
  action?: ReactNode;
}

export interface PortfolioCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
}

export interface GenericCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

/**
 * Card genérica reutilizable con efectos hover
 */
export function Card({ children, className = "", hoverEffect = true }: GenericCardProps) {
  const hoverClasses = hoverEffect
    ? "hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 transform"
    : "";

  return (
    <div className={`bg-white rounded-2xl shadow-lg ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Card específica para servicios con ícono y gradiente
 */
export function ServiceCard({ icon: Icon, title, description, gradientColor, action }: ServiceCardProps) {
  return (
    <Card className="p-8 group">
      {/* Icon */}
      <div
        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradientColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
      >
        <Icon className="text-white text-3xl" />
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-6">
        {description}
      </p>

      {/* Action */}
      {action || (
        <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center group-hover:gap-2 gap-1">
          Más información
          <span className="transform group-hover:translate-x-1 transition-transform">→</span>
        </button>
      )}
    </Card>
  );
}

/**
 * Card específica para portfolio con imagen y overlay
 */
export function PortfolioCard({ title, description, image, category }: PortfolioCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
        <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          {category && (
            <span className="text-xs uppercase tracking-wide text-gray-300 mb-2 block">
              {category}
            </span>
          )}
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-200 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Card de información con ícono (para contacto, features, etc)
 */
export interface InfoCardProps {
  icon: IconType;
  title: string;
  content: string;
  link?: string;
  iconBgColor?: string;
  iconColor?: string;
}

export function InfoCard({
  icon: Icon,
  title,
  content,
  link,
  iconBgColor = "bg-primary-100",
  iconColor = "text-primary-600",
}: InfoCardProps) {
  const Component = link ? "a" : "div";
  const linkProps = link ? { href: link } : {};

  return (
    <Component
      {...linkProps}
      className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
    >
      <div
        className={`flex-shrink-0 w-12 h-12 rounded-lg ${iconBgColor} flex items-center justify-center group-hover:bg-primary-600 transition-colors`}
      >
        <Icon className={`${iconColor} group-hover:text-white text-xl transition-colors`} />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-gray-600">{content}</p>
      </div>
    </Component>
  );
}
