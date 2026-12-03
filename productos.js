// =====================================================================
//  CATÁLOGO DE TEW CONFECCIONES
//  Para agregar, quitar o cambiar una prenda, edita esta lista.
//  - ref:       código del modelo (aparece en la tarjeta y en el WhatsApp)
//  - nombre:    nombre del modelo
//  - categoria: polos | camisas | casacas | buzos | uniformes
//  - tela, tallas: texto libre
//  - colores:   lista de colores en formato hexadecimal (#RRGGBB)
//  - foto:      enlace a la foto o ruta local, por ejemplo "assets/img/polo.jpg"
//  Las fotos actuales son referenciales (Unsplash). Reemplázalas por las tuyas.
// =====================================================================

const UNSPLASH = (id) => `https://images.unsplash.com/photo-${id}?w=700&h=875&fit=crop&q=75&auto=format`;

const PRODUCTOS = [
  { ref: "TEW-01", nombre: "Polo piqué clásico", categoria: "polos",
    tela: "Piqué 100% algodón", tallas: "S a XXL",
    colores: ["#FFFFFF", "#1F2A44", "#A45A6C", "#2E1B17"], foto: UNSPLASH("1671438118097-479e63198629") },
  { ref: "TEW-02", nombre: "Polo con ribete en cuello", categoria: "polos",
    tela: "Piqué con cuello tejido", tallas: "S a XXL",
    colores: ["#FFFFFF", "#5B86A6", "#1F2A44"], foto: UNSPLASH("1720514496161-914011a9ee02") },
  { ref: "TEW-03", nombre: "Camiseta cuello redondo", categoria: "polos",
    tela: "Jersey 30/1 peinado", tallas: "XS a XXL",
    colores: ["#FFFFFF", "#F1E5D8", "#2E1B17", "#8F263B"], foto: UNSPLASH("1651761179569-4ba2aa054997") },
  { ref: "TEW-04", nombre: "Camisa Oxford manga larga", categoria: "camisas",
    tela: "Oxford de algodón", tallas: "S a XXL",
    colores: ["#FFFFFF", "#BFD3E6"], foto: UNSPLASH("1603252109303-2751441dd157") },
  { ref: "TEW-05", nombre: "Camisa de vestir", categoria: "camisas",
    tela: "Popelina o microfibra estampada", tallas: "S a XXL",
    colores: ["#FFFFFF", "#2A3550", "#6A2236"], foto: UNSPLASH("1602810318383-e386cc2a3ccf") },
  { ref: "TEW-06", nombre: "Blusa con lazo", categoria: "camisas",
    tela: "Crepé o gasa", tallas: "XS a XL",
    colores: ["#FFFFFF", "#F1F0E2", "#E8B9C1"], foto: UNSPLASH("1608234807905-4466023792f5") },
  { ref: "TEW-07", nombre: "Casaca bomber", categoria: "casacas",
    tela: "Microfibra con forro", tallas: "S a XXL",
    colores: ["#B5653F", "#2E1B17", "#4A5A3C"], foto: UNSPLASH("1591047139829-d91aecb6caea") },
  { ref: "TEW-08", nombre: "Casaca acolchada", categoria: "casacas",
    tela: "Taslán con relleno térmico", tallas: "S a XXL",
    colores: ["#F1F0E2", "#2E1B17", "#704638"], foto: UNSPLASH("1706765779494-2705542ebe74") },
  { ref: "TEW-09", nombre: "Chaqueta denim", categoria: "casacas",
    tela: "Denim 12 oz", tallas: "S a XL",
    colores: ["#7E9BB8", "#2F3E57"], foto: UNSPLASH("1543076447-215ad9ba6923") },
  { ref: "TEW-10", nombre: "Polerón con capucha", categoria: "buzos",
    tela: "French terry o frisa", tallas: "S a XXL",
    colores: ["#FFFFFF", "#BFC3C6", "#2E1B17", "#A45A6C"], foto: UNSPLASH("1620799140188-3b2a02fd9a77") },
  { ref: "TEW-11", nombre: "Conjunto jogger", categoria: "buzos",
    tela: "French terry", tallas: "XS a XL",
    colores: ["#6B7679", "#E8B9C1", "#F1E5D8"], foto: UNSPLASH("1759229874786-6d0cc75d95be") },
  { ref: "TEW-12", nombre: "Chaqueta de chef", categoria: "uniformes",
    tela: "Drill antifluidos", tallas: "S a XXL",
    colores: ["#FFFFFF", "#2E1B17"], foto: UNSPLASH("1579705625203-9e335af5abc7") },
];

const CATEGORIAS = {
  todos: "Todos",
  polos: "Polos y camisetas",
  camisas: "Camisas y blusas",
  casacas: "Casacas",
  buzos: "Buzos y joggers",
  uniformes: "Uniformes",
};
