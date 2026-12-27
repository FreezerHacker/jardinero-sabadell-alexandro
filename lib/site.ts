// Ficha del negocio: fuente única de datos.
export const site = {
  name: "Jardinero Sabadell Alexandro",
  brand: "Alexandro",
  domain: "https://jardinerosabadellalexandro.es",
  city: "Sabadell",
  province: "Barcelona",
  phoneDisplay: "931 22 38 83",
  phoneE164: "+34931223883",
  email: "info@jardinerosabadellalexandro.es",
  address: {
    street: "Carrer de Paco Mutlló, 130",
    // Confirmar el código postal con la ficha de Google antes de publicar.
    postalCode: "",
    locality: "Sabadell",
  },
  // Días del horario: confirmar. Ahora: todos los días de 08:00 a 21:00.
  hours: "Todos los días, de 08:00 a 21:00",
  hoursShort: "08:00 – 21:00",
  opens: "08:00",
  closes: "21:00",
  openDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  yearsExperience: 27,
  legal: {
    titular: "[PENDIENTE: nombre o razón social]",
    nif: "[PENDIENTE: NIF/CIF]",
    direccion: "[PENDIENTE: domicilio del titular]",
  },
} as const;

export const fullAddress = [site.address.street, site.address.postalCode, site.address.locality]
  .filter(Boolean)
  .join(", ");

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;

export const absoluteUrl = (path = "/") =>
  `${site.domain}${path === "/" ? "" : path}`;

export const barrios = [
  "Centre",
  "Gràcia",
  "Creu Alta",
  "La Concòrdia",
  "Can Rull",
  "Ca n'Oriac",
  "Can Puiggener",
  "Torre-romeu",
  "La Creu de Barberà",
  "Covadonga",
  "Can Deu",
  "La Plana del Pintor",
  "Sant Julià",
  "Espronceda",
  "Campoamor",
  "Els Merinals",
  "Can Feu",
  "Sol i Padrís",
  "Sant Oleguer",
  "Hostafrancs",
  "Les Termes",
  "Togores",
  "Can Llong",
  "Castellarnau",
  "Arraona",
  "La Roureda",
];

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-nosotros", label: "Quiénes somos" },
  { href: "/contacto", label: "Contacto" },
];
