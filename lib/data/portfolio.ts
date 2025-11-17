/**
 * Interfaces para Portfolio
 */
export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface PortfolioCategory {
  id: string;
  label: string;
}

/**
 * Categorías de portfolio
 */
export const portfolioCategories: PortfolioCategory[] = [
  { id: "todos", label: "Todos" },
  { id: "medallas", label: "Medallas" },
  { id: "trofeos", label: "Trofeos" },
  { id: "diseños", label: "Diseños 3D" },
];

/**
 * Items de portfolio (datos de ejemplo)
 * TODO: Reemplazar con datos de DatoCMS
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Medalla Corporativa Premium",
    category: "medallas",
    image: "https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Medalla+1",
    description: "Medalla personalizada para evento corporativo",
  },
  {
    id: 2,
    title: "Trofeo Deportivo Elite",
    category: "trofeos",
    image: "https://via.placeholder.com/600x400/a855f7/ffffff?text=Trofeo+1",
    description: "Trofeo para campeonato regional",
  },
  {
    id: 3,
    title: "Diseño 3D Arquitectónico",
    category: "diseños",
    image: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Dise%C3%B1o+1",
    description: "Modelo 3D de edificio comercial",
  },
  {
    id: 4,
    title: "Medalla Académica",
    category: "medallas",
    image: "https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Medalla+2",
    description: "Medalla de honor para graduación",
  },
  {
    id: 5,
    title: "Trofeo Personalizado",
    category: "trofeos",
    image: "https://via.placeholder.com/600x400/a855f7/ffffff?text=Trofeo+2",
    description: "Trofeo único para evento especial",
  },
  {
    id: 6,
    title: "Figura Decorativa 3D",
    category: "diseños",
    image: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Dise%C3%B1o+2",
    description: "Escultura personalizada para hogar",
  },
];

/**
 * Función para obtener portfolio items
 * Preparada para integración futura con DatoCMS
 */
export const getPortfolioItems = async (): Promise<PortfolioItem[]> => {
  // TODO: Fetch from DatoCMS
  // const response = await fetchFromDatoCMS();
  // return response.data;

  return portfolioItems;
};

/**
 * Función para filtrar items por categoría
 */
export const filterByCategory = (
  items: PortfolioItem[],
  category: string
): PortfolioItem[] => {
  if (category === "todos") {
    return items;
  }
  return items.filter((item) => item.category === category);
};
