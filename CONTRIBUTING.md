# Guía de Contribución - Wintronic Web

Gracias por tu interés en contribuir al sitio web de Wintronic.

## Flujo de Trabajo

1. Crea una rama para tu feature/fix
2. Realiza tus cambios
3. Asegúrate de que el código pase el linter
4. Crea un pull request

## Estándares de Código

### TypeScript

- Usa tipos explícitos cuando sea posible
- Evita el uso de `any`
- Documenta funciones complejas

### React/Next.js

- Usa componentes funcionales con hooks
- Mantén los componentes pequeños y reutilizables
- Usa "use client" solo cuando sea necesario

### Estilos

- Usa Tailwind CSS para estilos
- Mantén la consistencia con el sistema de diseño
- Evita estilos inline cuando sea posible

### Commits

Usa mensajes de commit descriptivos:

```
feat: Añadir nueva sección de testimonios
fix: Corregir responsive en navbar
docs: Actualizar README con instrucciones de deploy
style: Mejorar espaciado en sección de servicios
refactor: Optimizar consultas a DatoCMS
```

## Testing

Antes de hacer commit:

```bash
npm run lint    # Verificar código
npm run build   # Asegurar que compile
```

## Preguntas

Si tienes dudas, crea un issue en el repositorio.
