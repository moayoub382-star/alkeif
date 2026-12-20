import { PageSchema } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { Occasions } from "@/components/home/Occasions";
import { Hero } from "@/components/home/Hero";
import { MenuPreview } from "@/components/home/MenuPreview";
import { Experience } from "@/components/home/Experience";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { ReserveCta } from "@/components/home/ReserveCta";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <PageSchema path="/" name={site.name.en} locale="en" />
      <Hero />
      <MenuPreview />
      <Experience />
      <GalleryStrip />
      <Occasions />
      <ReserveCta />
      <Contact />
    </>
  );
}
