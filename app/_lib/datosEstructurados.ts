import { sitio } from "./sitio";

// Datos estructurados (schema.org) para que Google entienda que la página es
// un alquiler vacacional: ubicación, capacidad, comodidades, fotos y precio.
// Validar en https://search.google.com/test/rich-results
const fotos = [
  "vista-mar",
  "living",
  "comedor-cocina",
  "dormitorio",
  "vista-mar-cocina",
  "cocina",
  "bano-lavatorio",
  "bano-banadera",
  "vista-balcon",
  "cochera",
].map((nombre) => `${sitio}/fotos/galeria/${nombre}.jpg`);

// Los nombres y valores tienen que ser los de la lista de Google, en inglés:
// https://developers.google.com/search/docs/appearance/structured-data/vacation-rental
const comodidad = (name: string, value: true | string = true) => ({
  "@type": "LocationFeatureSpecification",
  name,
  value,
});

export const alquilerVacacional = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  additionalType: "Apartment",
  "@id": `${sitio}/#alquiler`,
  identifier: "costanera-687",
  name: "Alquiler Monte Hermoso · Departamento frente al mar",
  description:
    "Alquiler de un departamento luminoso en Monte Hermoso, sobre la Costanera y frente a la playa. Para hasta 3 personas, con 1 dormitorio, aire acondicionado, cochera, Wi‑Fi y parrilla.",
  url: `${sitio}/`,
  image: [`${sitio}/fotos/hero-atardecer-horizonte.jpg`, ...fotos],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Costanera 687",
    addressLocality: "Monte Hermoso",
    addressRegion: "Provincia de Buenos Aires",
    postalCode: "B8153",
    addressCountry: "AR",
  },
  // Coordenadas de "Costanera 687" en Google Maps (las mismas del mapa del sitio).
  latitude: -38.9886299,
  longitude: -61.2971111,
  geo: {
    "@type": "GeoCoordinates",
    latitude: -38.9886299,
    longitude: -61.2971111,
  },
  telephone: "+5492915014500",
  priceRange: "Aprox. $150.000 ARS por noche",
  checkinTime: "14:00:00-03:00",
  checkoutTime: "10:00:00-03:00",
  petsAllowed: false,
  knowsLanguage: "es",
  containsPlace: {
    "@type": "Accommodation",
    additionalType: "EntirePlace",
    numberOfBedrooms: 1,
    numberOfBathroomsTotal: 1,
    occupancy: { "@type": "QuantitativeValue", value: 3 },
    amenityFeature: [
      comodidad("ac"),
      comodidad("wifi"),
      comodidad("kitchen"),
      comodidad("tv"),
      comodidad("balcony"),
      comodidad("outdoorGrill"),
      comodidad("parkingType", "Free"),
      comodidad("beachAccess"),
    ],
  },
};
