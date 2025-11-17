# Configuración de DatoCMS para Wintronic

Este documento explica cómo configurar DatoCMS para el sitio web de Wintronic.

## 1. Crear Cuenta en DatoCMS

1. Ve a [DatoCMS](https://www.datocms.com/) y crea una cuenta gratuita
2. Crea un nuevo proyecto llamado "Wintronic"

## 2. Configurar Modelos de Contenido

### Modelo: Portfolio Item (portfolio_item)

Crea un modelo para los items del portafolio con los siguientes campos:

- **Title** (String, Single-line string)
  - Field ID: `title`
  - Required: Yes
  - Validations: Min 3 chars, Max 100 chars

- **Description** (String, Multiple-paragraph text)
  - Field ID: `description`
  - Required: Yes

- **Category** (String, Single-line string, con dropdown)
  - Field ID: `category`
  - Required: Yes
  - Valores permitidos:
    - `medallas` - Medallas
    - `trofeos` - Trofeos
    - `diseños` - Diseños 3D

- **Image** (Single asset)
  - Field ID: `image`
  - Required: Yes
  - Validations: Only images

- **Created At** (Date)
  - Field ID: `createdAt`
  - Required: Yes

### Modelo: Company Info (company_info)

Modelo único (singleton) para la información de la empresa:

- **Name** (String, Single-line string)
  - Field ID: `name`
  - Default: "Wintronic"

- **Description** (String, Multiple-paragraph text)
  - Field ID: `description`

- **Email** (String, Single-line string)
  - Field ID: `email`
  - Validation: Email format

- **Phone** (String, Single-line string)
  - Field ID: `phone`

- **WhatsApp Number** (String, Single-line string)
  - Field ID: `whatsappNumber`
  - Example: "573000000000"

- **Address** (String, Single-line string)
  - Field ID: `address`

- **Logo** (Single asset)
  - Field ID: `logo`
  - Validations: Only images

- **Social Media** (JSON)
  - Field ID: `socialMedia`
  - Estructura:
    ```json
    {
      "facebook": "url",
      "instagram": "url",
      "twitter": "url",
      "linkedin": "url"
    }
    ```

### Modelo: Service (service)

Modelo para los servicios ofrecidos:

- **Title** (String, Single-line string)
  - Field ID: `title`
  - Required: Yes

- **Description** (String, Multiple-paragraph text)
  - Field ID: `description`
  - Required: Yes

- **Icon** (String, Single-line string)
  - Field ID: `icon`
  - Nota: Nombre del ícono de react-icons (ej: "FaMedal", "FaTrophy")

- **Order** (Integer)
  - Field ID: `order`
  - Para ordenar los servicios

## 3. Obtener API Token

1. Ve a Settings → API Tokens
2. Crea un nuevo token de **solo lectura** (Read-only)
3. Copia el token

## 4. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# DatoCMS Configuration
NEXT_PUBLIC_DATOCMS_API_TOKEN=tu_token_aqui

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=573000000000
NEXT_PUBLIC_WHATSAPP_MESSAGE=Hola! Me interesa conocer más sobre los diseños 3D personalizados de Wintronic

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://wintronic.com
```

## 5. Poblar Contenido Inicial

### Portfolio Items de Ejemplo

Crea algunos items de portafolio:

1. **Medalla Corporativa Premium**
   - Category: medallas
   - Description: Medalla personalizada para evento corporativo
   - Image: Sube una imagen de una medalla

2. **Trofeo Deportivo Elite**
   - Category: trofeos
   - Description: Trofeo para campeonato regional
   - Image: Sube una imagen de un trofeo

3. **Diseño 3D Arquitectónico**
   - Category: diseños
   - Description: Modelo 3D de edificio comercial
   - Image: Sube una imagen del diseño

### Company Info

Completa la información de la empresa:

- Name: Wintronic
- Description: Empresa especializada en diseño 3D personalizado...
- Email: info@wintronic.com
- Phone: +57 300 000 0000
- WhatsApp Number: 573000000000
- Address: Colombia
- Social Media: Añade tus URLs de redes sociales

### Services

Crea los servicios:

1. **Medallas Personalizadas**
   - Icon: FaMedal
   - Order: 1
   - Description: Diseñamos medallas únicas...

2. **Trofeos a Medida**
   - Icon: FaTrophy
   - Order: 2
   - Description: Trofeos personalizados...

(Continúa con los demás servicios)

## 6. Integración en el Código

Los componentes ya están preparados para usar DatoCMS. Una vez configurado:

1. Actualiza los componentes para usar datos reales de DatoCMS
2. Reemplaza los datos estáticos por llamadas a las funciones en `lib/datocms.ts`
3. Prueba localmente con `npm run dev`

## 7. Recursos Adicionales

- [Documentación de DatoCMS](https://www.datocms.com/docs)
- [GraphQL API Reference](https://www.datocms.com/docs/content-delivery-api)
- [Next.js Integration Guide](https://www.datocms.com/docs/next-js)

## 8. Próximos Pasos

1. [ ] Crear cuenta en DatoCMS
2. [ ] Configurar modelos de contenido
3. [ ] Obtener API token
4. [ ] Crear archivo `.env.local`
5. [ ] Poblar contenido inicial
6. [ ] Actualizar componentes para usar datos de DatoCMS
7. [ ] Probar localmente
8. [ ] Deploy a producción
