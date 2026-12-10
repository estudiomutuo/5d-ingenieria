// Orden y fotos de los servicios; los textos viven en messages/<locale>.json
export const services = [
  { slug: "bim", image: "/images/services/service-07.png" },
  { slug: "structural-design", image: "/images/services/service-02.png" },
  { slug: "architecture", image: "/images/services/service-01.png" },
  { slug: "materials-lab", image: "/images/services/service-05.png" },
  { slug: "surveying", image: "/images/services/service-08.jpg" },
  { slug: "geotechnics", image: "/images/services/service-04.png" },
  { slug: "environment", image: "/images/services/service-06.png" },
  { slug: "socioeconomic-studies", image: "/images/services/service-03.png" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
