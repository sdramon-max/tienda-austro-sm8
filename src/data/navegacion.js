// =========================================================
// Tienda Austro · Estructura de navegación
// Diseño Web · Semana 10 · Navegación y estructura de contenido
// ---------------------------------------------------------
// El menú vive en UN solo lugar. El Header, el Footer y el mapa
// del sitio leen este arreglo: si agregas una página aquí,
// aparece en los tres sitios a la vez.
// =========================================================


export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Contacto", href: "/contacto" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
];

export function esActivo(href, rutaActual) {
  if (href === "/") {
    return rutaActual === "/";
  }

  if (href === "/productos") {
    return (
      rutaActual.startsWith("/productos") ||
      rutaActual.startsWith("/producto/") ||
      rutaActual.startsWith("/categoria/")
    );
  }

  return rutaActual.startsWith(href);
}
