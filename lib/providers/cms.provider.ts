/**
 * Data Provider para CMS (DatoCMS)
 * Abstrae la lógica de fetching de datos del CMS
 * Facilita cambio futuro de CMS si es necesario
 */

import { datocmsConfig } from "@/lib/config/env";
import { Service } from "@/lib/data/services";
import { PortfolioItem } from "@/lib/data/portfolio";

/**
 * Interface base para providers de CMS
 */
export interface CMSProvider {
  getServices(): Promise<Service[]>;
  getPortfolioItems(): Promise<PortfolioItem[]>;
  // Agregar más métodos según necesidad
}

/**
 * Implementación de DatoCMS Provider
 */
class DatoCMSProvider implements CMSProvider {
  private apiToken: string;
  private environment: string;

  constructor() {
    this.apiToken = datocmsConfig.apiToken;
    this.environment = datocmsConfig.environment;
  }

  /**
   * Fetch genérico a DatoCMS GraphQL API
   */
  private async fetchFromDatoCMS<T>(query: string): Promise<T> {
    if (!this.apiToken) {
      throw new Error("DatoCMS API token not configured");
    }

    try {
      const response = await fetch("https://graphql.datocms.com/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiToken}`,
          ...(this.environment !== "main" && {
            "X-Environment": this.environment,
          }),
        },
        body: JSON.stringify({ query }),
        next: {
          // Revalidar cada hora
          revalidate: 3600,
        },
      });

      if (!response.ok) {
        throw new Error(`DatoCMS API error: ${response.statusText}`);
      }

      const json = await response.json();

      if (json.errors) {
        throw new Error(`DatoCMS GraphQL errors: ${JSON.stringify(json.errors)}`);
      }

      return json.data;
    } catch (error) {
      console.error("Error fetching from DatoCMS:", error);
      throw error;
    }
  }

  /**
   * Obtener servicios desde DatoCMS
   * TODO: Implementar cuando el modelo esté creado en DatoCMS
   */
  async getServices(): Promise<Service[]> {
    // const query = `
    //   query {
    //     allServices {
    //       id
    //       title
    //       description
    //       icon
    //       color
    //     }
    //   }
    // `;

    // const data = await this.fetchFromDatoCMS<{ allServices: any[] }>(query);
    // return data.allServices.map(mapDatoCMSServiceToService);

    // Por ahora retornar array vacío hasta que DatoCMS esté configurado
    return [];
  }

  /**
   * Obtener portfolio items desde DatoCMS
   * TODO: Implementar cuando el modelo esté creado en DatoCMS
   */
  async getPortfolioItems(): Promise<PortfolioItem[]> {
    // const query = `
    //   query {
    //     allPortfolioItems {
    //       id
    //       title
    //       description
    //       category
    //       image {
    //         url
    //         alt
    //       }
    //     }
    //   }
    // `;

    // const data = await this.fetchFromDatoCMS<{ allPortfolioItems: any[] }>(query);
    // return data.allPortfolioItems.map(mapDatoCMSItemToPortfolioItem);

    // Por ahora retornar array vacío hasta que DatoCMS esté configurado
    return [];
  }
}

/**
 * Mock provider para desarrollo/testing
 */
class MockCMSProvider implements CMSProvider {
  async getServices(): Promise<Service[]> {
    // Importar datos mock
    const { services } = await import("@/lib/data/services");
    return services;
  }

  async getPortfolioItems(): Promise<PortfolioItem[]> {
    // Importar datos mock
    const { portfolioItems } = await import("@/lib/data/portfolio");
    return portfolioItems;
  }
}

/**
 * Factory function para crear el provider apropiado
 */
export const createCMSProvider = (): CMSProvider => {
  // Si el token de DatoCMS está configurado, usar DatoCMS
  // De lo contrario, usar el mock provider
  if (datocmsConfig.apiToken) {
    return new DatoCMSProvider();
  }

  console.warn("DatoCMS not configured, using mock provider");
  return new MockCMSProvider();
};

/**
 * Instancia singleton del provider
 */
export const cmsProvider = createCMSProvider();

/**
 * Helper functions para obtener datos
 * Estas son las funciones que los componentes deben usar
 */
export const getCMSServices = async (): Promise<Service[]> => {
  try {
    const services = await cmsProvider.getServices();

    // Si DatoCMS no retorna datos, usar datos mock
    if (services.length === 0) {
      const { services: mockServices } = await import("@/lib/data/services");
      return mockServices;
    }

    return services;
  } catch (error) {
    console.error("Error loading services:", error);
    // Fallback a datos mock en caso de error
    const { services: mockServices } = await import("@/lib/data/services");
    return mockServices;
  }
};

export const getCMSPortfolioItems = async (): Promise<PortfolioItem[]> => {
  try {
    const items = await cmsProvider.getPortfolioItems();

    // Si DatoCMS no retorna datos, usar datos mock
    if (items.length === 0) {
      const { portfolioItems: mockItems } = await import("@/lib/data/portfolio");
      return mockItems;
    }

    return items;
  } catch (error) {
    console.error("Error loading portfolio items:", error);
    // Fallback a datos mock en caso de error
    const { portfolioItems: mockItems } = await import("@/lib/data/portfolio");
    return mockItems;
  }
};
