import { IconType } from "react-icons";
import { FaTrophy, FaMedal, FaCube, FaPrint, FaPalette, FaRocket } from "react-icons/fa";

export interface Service {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

/**
 * Datos de servicios
 * TODO: Reemplazar con datos de DatoCMS cuando esté configurado
 */
export const services: Service[] = [
  {
    icon: FaMedal,
    title: "Medallas Personalizadas",
    description: "Diseñamos medallas únicas para eventos deportivos, académicos y corporativos con acabados de alta calidad.",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: FaTrophy,
    title: "Trofeos a Medida",
    description: "Trofeos personalizados que destacan logros especiales. Diseños únicos que reflejan la importancia del momento.",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: FaCube,
    title: "Modelado 3D",
    description: "Creamos modelos 3D detallados para cualquier proyecto. Desde prototipos hasta piezas decorativas.",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: FaPrint,
    title: "Impresión 3D",
    description: "Materializamos tus diseños con tecnología de impresión 3D de última generación y materiales premium.",
    color: "from-green-400 to-green-600",
  },
  {
    icon: FaPalette,
    title: "Diseño Personalizado",
    description: "Trabajamos contigo para crear diseños únicos que representen perfectamente tu visión y marca.",
    color: "from-pink-400 to-pink-600",
  },
  {
    icon: FaRocket,
    title: "Entrega Rápida",
    description: "Procesos optimizados para entregas rápidas sin comprometer la calidad. Envíos a todo Colombia.",
    color: "from-orange-400 to-orange-600",
  },
];

/**
 * Función para obtener servicios
 * Preparada para integración futura con DatoCMS
 */
export const getServices = async (): Promise<Service[]> => {
  // TODO: Fetch from DatoCMS
  // const response = await fetchFromDatoCMS();
  // return response.data;

  return services;
};
