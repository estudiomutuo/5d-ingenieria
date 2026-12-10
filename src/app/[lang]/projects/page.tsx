import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OtherWorks from "@/components/sections/projects/OtherWorks";
import ProjectCard from "@/components/sections/projects/ProjectCard";
import ProjectTabs from "@/components/sections/projects/ProjectTabs";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localeAlternates } from "@/lib/seo";

type ProjectsPageProps = PageProps<"/[lang]/projects">;

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.projects.title,
    alternates: localeAlternates(lang, "/projects"),
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { projects: texts } = await getDictionary(lang);
  const { labels } = texts;

  const projectGrid = (
    <div className="grid gap-3 md:grid-cols-2 md:gap-0 min-[1101px]:grid-cols-3">
      {projects.map((project) => {
        const text = texts.items[project.slug];
        return (
          <ProjectCard
            key={project.slug}
            image={project.image}
            name={text.name}
            year={project.year}
            fields={[
              { label: labels.client, value: project.client },
              { label: labels.promoter, value: project.promoter },
              { label: labels.location, value: text.location },
              { label: labels.scope, value: text.scope },
              { label: labels.services, value: text.services },
            ]}
          />
        );
      })}
    </div>
  );

  return (
    <main className="mx-auto w-[min(1400px,calc(100%-40px))] pt-[50px] pb-16 md:pt-[95px] md:pb-[120px]">
      <Reveal>
        <h1 className="mb-2.5 text-center text-[32px] font-extrabold tracking-[-0.03em] text-night md:mt-5 md:mb-3 md:text-[56px]">
          {texts.title}
        </h1>
      </Reveal>
      <ProjectTabs
        tabs={[texts.doneTab, texts.otherTab]}
        panels={[projectGrid, <OtherWorks key="other" categories={texts.otherWorks} countLabel={texts.worksCount} />]}
      />
    </main>
  );
}
