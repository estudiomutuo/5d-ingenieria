type ProjectDetailProps = {
  name: string;
  year: string;
  fields: { label: string; value: string }[];
  visible: boolean;
  // "dark": texto oscuro (Home); "light": texto blanco y más compacto (página de proyectos)
  tone: "dark" | "light";
  className?: string;
};

// Panel aqua que tapa la foto y muestra la ficha del proyecto
export default function ProjectDetail({ name, year, fields, visible, tone, className = "" }: ProjectDetailProps) {
  const dark = tone === "dark";
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-0 z-3 bg-aqua/95 transition duration-300 ease-out ${
        dark ? "p-[25px] text-night" : "p-[22px] text-white md:px-[21px]"
      } ${visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"} ${className}`}
    >
      <h3 className={`text-lg leading-[1.25] uppercase ${dark ? "mb-[22px]" : "mb-3.5"}`}>{name}</h3>
      {fields.map(({ label, value }) => (
        <div key={label}>
          <small className={`block text-[9px] font-bold ${dark ? "tracking-[0.12em]" : "tracking-[0.15em]"}`}>
            {label}
          </small>
          <p
            className={`text-inherit ${
              dark ? "mt-[3px] mb-[13px] text-xs leading-[1.35]" : "mt-0.5 mb-2 text-[11.5px] leading-[1.3]"
            }`}
          >
            {value}
          </p>
        </div>
      ))}
      <b className={`absolute font-display ${dark ? "bottom-5 text-2xl" : "bottom-3.5 text-[22px]"}`}>{year}</b>
    </div>
  );
}
