/**
 * DatoCMS Integration
 *
 * Este archivo contiene las funciones para interactuar con DatoCMS
 */

const DATOCMS_API_TOKEN = process.env.NEXT_PUBLIC_DATOCMS_API_TOKEN;

interface DatoCMSRequest {
  query: string;
  variables?: Record<string, any>;
  preview?: boolean;
}

/**
 * Función para hacer peticiones a la API de DatoCMS
 */
export async function fetchDatoCMS({ query, variables, preview = false }: DatoCMSRequest) {
  const endpoint = preview
    ? 'https://graphql.datocms.com/preview'
    : 'https://graphql.datocms.com/';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DATOCMS_API_TOKEN}`,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      // Revalidar cada 60 segundos
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`DatoCMS API error: ${response.statusText}`);
    }

    const json = await response.json();

    if (json.errors) {
      console.error('DatoCMS GraphQL errors:', json.errors);
      throw new Error('Failed to fetch data from DatoCMS');
    }

    return json.data;
  } catch (error) {
    console.error('Error fetching from DatoCMS:', error);
    throw error;
  }
}

/**
 * Query para obtener todos los proyectos del portafolio
 */
export const GET_PORTFOLIO_ITEMS = `
  query GetPortfolioItems {
    allPortfolioItems {
      id
      title
      description
      category
      image {
        url
        alt
        responsiveImage(imgixParams: { fit: crop, w: 600, h: 400, auto: format }) {
          srcSet
          webpSrcSet
          sizes
          src
          width
          height
          aspectRatio
          alt
          title
          base64
        }
      }
      createdAt
    }
  }
`;

/**
 * Query para obtener información de la empresa
 */
export const GET_COMPANY_INFO = `
  query GetCompanyInfo {
    companyInfo {
      name
      description
      email
      phone
      whatsappNumber
      address
      socialMedia {
        facebook
        instagram
        twitter
        linkedin
      }
      logo {
        url
        alt
      }
    }
  }
`;

/**
 * Query para obtener los servicios
 */
export const GET_SERVICES = `
  query GetServices {
    allServices {
      id
      title
      description
      icon
      order
    }
  }
`;

/**
 * Funciones helper para tipos de contenido específicos
 */

export async function getPortfolioItems() {
  try {
    const data = await fetchDatoCMS({ query: GET_PORTFOLIO_ITEMS });
    return data.allPortfolioItems || [];
  } catch (error) {
    console.error('Error fetching portfolio items:', error);
    return [];
  }
}

export async function getCompanyInfo() {
  try {
    const data = await fetchDatoCMS({ query: GET_COMPANY_INFO });
    return data.companyInfo || null;
  } catch (error) {
    console.error('Error fetching company info:', error);
    return null;
  }
}

export async function getServices() {
  try {
    const data = await fetchDatoCMS({ query: GET_SERVICES });
    return data.allServices || [];
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}
