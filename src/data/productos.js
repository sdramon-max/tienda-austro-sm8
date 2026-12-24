// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  {
    id: 7,
    nombre: "Bolso artesanal",
    categoria: "Bolsos",
    precio: 15.0,
    imagen: "/img/bolso.jpg",
    descripcion: "Bolso artesanal tejido a mano.",
    destacado: true,
  },

  {
    id: 8,
    nombre: "Poncho de lana",
    categoria: "Ropa",
    precio: 20.0,
    imagen: "/img/poncho.jpg",
    descripcion: "Tejido en otavalo es comodo, ideal para climas frios.",
    destacado: true,
  },


  {
    id: 9,
    nombre: "Bufandas tejidas a mano",
    categoria: "Accesorios",
    precio: 10.0,
    imagen: "/img/bufanda.jpg",
    descripcion: "Bufandas tejidas a mano, ideal para el clima frio",
    destacado: true,
  },
  {
    id: 10,
    nombre: "Collar de tagua ",
    categoria: "Collar",
    precio: 10.0,
    imagen: "/img/Collar de tagua.jpg",
    descripcion: "Collar artesanal elaborado con semillas de tagua",
    destacado: true,
  },
  {
    id: 11,
    nombre: "Gorro de frio",
    categoria: "Ropa",
    precio: 5.0,
    imagen: "/img/gorro.jpg",
    descripcion: "Gorro tejido a mano para clomas frios",
    destacado: true,
  },
];
// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" → "ceramica" · "Joyería" → "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" → "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];

