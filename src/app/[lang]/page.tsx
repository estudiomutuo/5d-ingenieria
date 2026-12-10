import { notFound } from "next/navigation";
import About from "@/components/sections/home/About";
import Clients from "@/components/sections/home/Clients";
import FeaturedProjects from "@/components/sections/home/FeaturedProjects";
import Hero from "@/components/sections/home/Hero";
import IntroSection from "@/components/sections/home/IntroSection";
import Specialties from "@/components/sections/home/Specialties";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { home, projects } = await getDictionary(lang);

  return (
    <main>
      <Hero lang={lang} labels={home.hero} />
      <About labels={home.about} />
      <IntroSection
        title={home.technology.title}
        paragraphs={home.technology.paragraphs}
        className="bg-pale py-14 md:py-[110px]"
      />
      <Specialties labels={home.specialties} />
      <FeaturedProjects lang={lang} labels={home.featured} projectTexts={projects} />
      <Clients title={home.clients.title} />
    </main>
  );
}
