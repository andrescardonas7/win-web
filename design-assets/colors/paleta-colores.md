# Paleta de Colores - Wintronic

Esta documentación describe la paleta de colores implementada en Tailwind CSS para el sitio web de Wintronic.

## Cómo Usar los Colores

Los colores se utilizan en Tailwind CSS con las siguientes clases:
- `text-{color}-{shade}` - Para color de texto
- `bg-{color}-{shade}` - Para color de fondo
- `border-{color}-{shade}` - Para color de bordes
- `from-{color}-{shade}` / `to-{color}-{shade}` - Para gradientes

Ejemplo: `bg-primary-600`, `text-secondary-700`, `border-accent-light`

---

## Escala de Colores Primarios (Primary)

Colores azules principales que representan tecnología e innovación. Usados en encabezados, botones principales y elementos destacados.

| Shade | Hex | RGB | Uso Recomendado |
|-------|-----|-----|-----------------|
| 50 | `#e8f4fb` | rgb(232, 244, 251) | Fondos muy claros |
| 100 | `#c4e3f8` | rgb(196, 227, 248) | Fondos claros, hover states |
| 200 | `#a8d5ea` | rgb(168, 213, 234) | Fondos sutiles |
| 300 | `#7eb6d9` | rgb(126, 182, 217) | Elementos secundarios claros |
| 400 | `#5fa8d3` | rgb(95, 168, 211) | Botones secundarios |
| 500 | `#4a8cc0` | rgb(74, 140, 192) | Botones estándar |
| 600 | `#3b6ea5` | rgb(59, 110, 165) | Botones principales, enlaces |
| 700 | `#2d5489` | rgb(45, 84, 137) | Texto destacado, bordes |
| 800 | `#1e3a6d` | rgb(30, 58, 109) | Encabezados, texto principal |
| 900 | `#162b52` | rgb(22, 43, 82) | Texto oscuro, fondos oscuros |

**Ejemplos de uso:**
- `bg-primary-600 text-white` - Botón principal
- `text-primary-800` - Encabezados
- `border-primary-200` - Bordes sutiles

---

## Escala de Colores Secundarios (Secondary)

Colores morados que añaden contraste y representan creatividad. Usados para acentos y elementos especiales.

| Shade | Hex | RGB | Uso Recomendado |
|-------|-----|-----|-----------------|
| 50 | `#f3e8ff` | rgb(243, 232, 255) | Fondos muy claros |
| 100 | `#e9d5ff` | rgb(233, 213, 255) | Fondos claros |
| 200 | `#d8b4fe` | rgb(216, 180, 254) | Fondos sutiles |
| 300 | `#c084fc` | rgb(192, 132, 252) | Elementos secundarios |
| 400 | `#a855f7` | rgb(168, 85, 247) | Acentos |
| 500 | `#9333ea` | rgb(147, 51, 234) | Botones secundarios |
| 600 | `#7b3fa5` | rgb(123, 63, 165) | Enlaces, botones |
| 700 | `#6b2c91` | rgb(107, 44, 145) | Texto destacado |
| 800 | `#5b1e7d` | rgb(91, 30, 125) | Texto oscuro |
| 900 | `#4a1565` | rgb(74, 21, 101) | Fondos oscuros |

**Ejemplos de uso:**
- `text-secondary-600` - Texto de acento
- `bg-secondary-700` - Fondos de acento
- `from-secondary-400 to-secondary-600` - Gradientes

---

## Colores de Acento (Accent)

Colores de conveniencia para accesos rápidos. Estos son alias de la escala primaria y secundaria.

| Nombre | Hex | RGB | Equivalente | Uso |
|--------|-----|-----|-------------|-----|
| light | `#c4e3f8` | rgb(196, 227, 248) | primary-100 | Fondos muy claros |
| medium | `#a8d5ea` | rgb(168, 213, 234) | primary-200 | Fondos intermedios |
| cyan | `#5fa8d3` | rgb(95, 168, 211) | primary-400 | Acentos cian |
| blue | `#3b6ea5` | rgb(59, 110, 165) | primary-600 | Acentos azules |
| purple | `#7b3fa5` | rgb(123, 63, 165) | secondary-600 | Acentos morados |
| dark | `#1e3a6d` | rgb(30, 58, 109) | primary-800 | Acentos oscuros |

**Ejemplos de uso:**
- `bg-gradient-to-br from-accent-light to-accent-medium/20` - Gradientes sutiles
- `text-accent-dark` - Texto de acento oscuro
- `border-accent-cyan` - Bordes cian

---

## Colores Tech

Colores específicos para elementos técnicos y decorativos.

| Nombre | Hex | RGB | Equivalente | Uso |
|--------|-----|-----|-------------|-----|
| blue | `#2d5489` | rgb(45, 84, 137) | primary-700 | Elementos técnicos azules |
| purple | `#6b2c91` | rgb(107, 44, 145) | secondary-700 | Elementos técnicos morados |
| cyan | `#7eb6d9` | rgb(126, 182, 217) | primary-300 | Elementos técnicos cian |

**Ejemplos de uso:**
- `fill-tech-blue` - SVG fills
- `stroke-tech-purple` - SVG strokes

---

## Combinaciones Recomendadas

### Fondos Claros
- `bg-accent-light/30` - Fondo muy sutil
- `bg-gradient-to-br from-accent-light/30 to-accent-medium/20` - Gradiente sutil

### Botones Primarios
- `bg-primary-600 hover:bg-primary-700 text-white` - Botón azul estándar
- `bg-gradient-to-br from-primary-500 to-primary-700` - Botón con gradiente

### Botones Secundarios
- `bg-secondary-600 hover:bg-secondary-700 text-white` - Botón morado estándar
- `bg-gradient-to-br from-secondary-400 to-secondary-600` - Botón morado con gradiente

### Texto
- `text-primary-800` - Encabezados principales
- `text-secondary-600` - Texto de acento
- `text-secondary-700` - Texto descriptivo con acento

### Bordes
- `border border-primary-100` - Borde muy sutil
- `border border-primary-200` - Borde sutil
- `border-2 border-primary-600` - Borde destacado

---

## Notas Adicionales

### Opacidad
Puedes usar modificadores de opacidad con `/` seguido del porcentaje:
- `bg-primary-600/50` - Fondo azul al 50% de opacidad
- `text-secondary-700/80` - Texto al 80% de opacidad

### Modo Oscuro
Actualmente el sitio no implementa modo oscuro, pero los tonos 700-900 están listos para usarse como fondos oscuros si se necesita en el futuro.

### Accesibilidad
Las combinaciones de colores han sido seleccionadas para cumplir con WCAG AA:
- Texto oscuro (700-900) sobre fondos claros (50-200) ✓
- Texto blanco sobre fondos 600+ ✓
- Evitar texto claro sobre fondos claros

### Filosofía de Color
- **Azules (Primary):** Representan tecnología, innovación y profesionalismo
- **Morados (Secondary):** Añaden creatividad, sofisticación y diferenciación
- **Gradientes:** Uso de gradientes sutiles para dar profundidad y modernidad
- **Opacidades:** Uso de opacidades bajas (10-30%) para fondos sutiles y elegantes
