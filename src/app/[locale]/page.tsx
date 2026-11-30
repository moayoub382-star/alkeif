import { Hero } from "@/components/home/Hero";
import { MenuPreview } from "@/components/home/MenuPreview";
import { Experience } from "@/components/home/Experience";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { ReserveCta } from "@/components/home/ReserveCta";
import { Contact } from "@/components/home/Contact";

/**
 * The homepage is deliberately short — six chapters, alternating night-navy
 * and paper-white so the scroll keeps a rhythm:
 *
 *   Hero (night) → Menu (paper) → Experience (night) → Gallery (paper) →
 *   Reservation (night) → Contact (paper) → Footer (night).
 *
 * Everything else lives one click away: the full menu, the story, private
 * dining, events and the FAQ have their own pages (see nav-links.ts).
 */
export default function Home() {
  return (
    <>
      <Hero />
      <MenuPreview />
      <Experience />
      <GalleryStrip />
      <ReserveCta />
      <Contact />
    </>
  );
}
