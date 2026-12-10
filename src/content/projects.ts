// Datos fijos de cada proyecto; nombre, ubicación, alcance y servicios están en messages/<locale>.json
export const projects = [
  {
    slug: "albigasta-aqueduct",
    image: "/images/projects/project-01.jpg",
    year: "2026",
    client: "CPC S.A. Empresa Constructora",
    promoter: "Subsecretaría de Recursos Hídricos de la Nación",
  },
  {
    slug: "brigadier-quiroga-avenue",
    image: "/images/projects/project-02.jpg",
    year: "2026",
    client: "Avinco Construcciones S.A.",
    promoter: "Ciudad Autónoma de Buenos Aires",
  },
  {
    slug: "dock-f-repaving",
    image: "/images/projects/project-03.jpg",
    year: "2026",
    client: "PF Compañía Constructora S.A.",
    promoter: "Puerto Buenos Aires",
  },
  {
    slug: "esquel-substation",
    image: "/images/projects/project-04.jpg",
    year: "2026",
    client: "TRANSPA S.A.",
    promoter: "TRANSPA S.A.",
  },
  {
    slug: "tc2000-street-circuit",
    image: "/images/projects/project-05.jpg",
    year: "2026",
    client: "AVINCO S.A.",
    promoter: "Corporación Sur",
  },
  {
    slug: "rp67-vaca-muerta",
    image: "/images/projects/project-06.jpg",
    year: "2026",
    client: "Coarco S.A. – Pose S.A. – UT",
    promoter: "Vialidad de la Provincia de Neuquén",
  },
  {
    slug: "banco-ciudad-club",
    image: "/images/projects/project-07.jpg",
    year: "2025",
    client: "Estudio KPL S.R.L.",
    promoter: "Banco Ciudad",
  },
  {
    slug: "epet-24",
    image: "/images/projects/project-08.jpg",
    year: "2025",
    client: "Ecosur Bahía S.A.",
    promoter: "Ministerio de Educación de Neuquén",
  },
  {
    slug: "rada-tilly-treatment-plant",
    image: "/images/projects/project-09.jpg",
    year: "2025",
    client: "CPC S.A.",
    promoter: "ENOHSA",
  },
  {
    slug: "puerto-galvan",
    image: "/images/projects/project-10.jpg",
    year: "2025",
    client: "Ecosur Bahía S.A. – Bahía Petróleo S.A. – UT",
    promoter: "Consorcio Puerto Bahía Blanca",
  },
  {
    slug: "river-monumental",
    image: "/images/projects/project-11.jpg",
    year: "2024",
    client: "Club Atlético River Plate",
    promoter: "Club Atlético River Plate",
  },
  {
    slug: "river-camp",
    image: "/images/projects/project-12.jpg",
    year: "2024",
    client: "Club Atlético River Plate",
    promoter: "Club Atlético River Plate",
  },
] as const;

export type Project = (typeof projects)[number];
