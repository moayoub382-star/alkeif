import { Link } from "@/i18n/Link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const occasions = [
  { title: "Birthday dinners", href: "/private-dining#birthdays", detail: "Bring your guest list and a date in mind." },
  { title: "Game nights", href: "/events", detail: "Check the match and seating before kickoff." },
  { title: "Private events", href: "/private-dining#venue", detail: "Ask about venue rental for your gathering." },
];

export function Occasions() {
  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="occasions">
      <Container>
        <Eyebrow>Gather at Al Keif</Eyebrow>
        <h2 id="occasions" className="font-display text-headline">Make a night of it.</h2>
        <div className="mt-9 grid gap-6 md:grid-cols-3 md:gap-10">
          {occasions.map(({ title, href, detail }) => (
            <Link key={title} href={href} className="group border-t border-primary/25 pt-5 hover:border-accent">
              <h3 className="flex items-center justify-between font-display text-2xl text-primary lg:text-3xl">
                {title}
                <span aria-hidden="true" className="text-accent motion-safe:transition-transform group-hover:translate-x-1">→</span>
              </h3>
              <p className="mt-2 leading-relaxed text-text-secondary">{detail}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
