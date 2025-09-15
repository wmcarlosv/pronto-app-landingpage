# ProntoApp Landing Page

Landing page moderna, completamente responsive y bilingüe (inglés/español) para promover la aplicación móvil ProntoApp.

## Características

- **Diseño Mobile First**: Optimizado para todos los dispositivos
- **Bilingüe**: Selector de idioma (ES/EN) que cambia todo el contenido al instante
- **Totalmente Responsive**: Adaptable a mobile, tablet y desktop
- **Animaciones Suaves**: Efectos visuales para mejorar la experiencia de usuario
- **Basado en Bootstrap 5**: Framework CSS moderno y flexible
- **FontAwesome Icons**: Iconos vectoriales escalables

## Estructura del Proyecto

```
prontoapp-landing/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5
- FontAwesome 6
- Google Fonts (Poppins)

## Funcionalidades

### Selector de Idioma
- Implementación de interruptor de idioma (ES/EN) en la navegación
- Sistema JavaScript que permite cambiar todo el contenido al instante
- Persistencia de preferencia de idioma usando localStorage

### Secciones
1. **Hero Section**: Título principal, subtítulo y CTA
2. **Introducción**: Destacando los valores de la aplicación
3. **Características**: Funcionalidades principales con iconos
4. **Precios**: Información de planes y beneficios
5. **Beneficios**: Ventajas de usar ProntoApp
6. **Testimonios**: Opiniones de clientes
7. **Contacto**: Formulario funcional con validación
8. **Footer**: Información de contacto, enlaces y selector de idioma

## Personalización

### Colores
Los colores principales se pueden modificar en la sección `:root` del archivo `css/style.css`:

```css
:root {
  --primary-color: #007bff;
  --accent-color: #fd7e14;
  --dark-color: #343a40;
  /* ... */
}
```

### Contenido
Todo el contenido traducible se encuentra en el archivo `js/script.js` en el objeto `translations`.

## Uso

Simplemente abre el archivo `index.html` en tu navegador para ver la landing page.

Para cambiar el contenido:
1. Modifica el HTML en `index.html`
2. Actualiza las traducciones en `js/script.js`
3. Ajusta los estilos en `css/style.css` si es necesario

## Desarrollo

No se requieren dependencias adicionales. El proyecto utiliza CDN para:
- Bootstrap 5
- FontAwesome 6
- Google Fonts (Poppins)

## Licencia

Este proyecto es parte del desarrollo de ProntoApp y está destinado para uso interno.