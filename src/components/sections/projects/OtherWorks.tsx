import { otherWorkImages } from "@/content/other-works";

type OtherWorksProps = {
  categories: { title: string; items: string[] }[];
  countLabel: string;
};

export default function OtherWorks({ categories, countLabel }: OtherWorksProps) {
  return (
    <div className="grid gap-[30px] md:grid-cols-2">
      {categories.map((category, index) => (
        <article key={category.title} className="overflow-hidden rounded-[20px] border border-line bg-white">
          <div
            className="grid h-[170px] place-items-center bg-night-2 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(#0e2531c2, #0e2531c2), url("${otherWorkImages[index]}")`,
            }}
          >
            <h2 className="text-center text-[30px] font-medium text-white md:text-[42px]">{category.title}</h2>
          </div>
          <div className="p-[30px]">
            <b className="font-display text-[13px] tracking-[0.1em] text-aqua-text">
              {countLabel.replace("{count}", String(category.items.length))}
            </b>
            <ul className="pt-2.5">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="relative border-b border-dashed border-line py-3 pl-6 leading-normal text-muted before:absolute before:top-[21px] before:left-0.5 before:size-2 before:rounded-[2px] before:bg-aqua"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
