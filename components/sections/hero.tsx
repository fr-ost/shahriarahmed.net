import { ButtonLink } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/social-links";
import { PortraitPlate } from "@/components/visuals/portrait-plate";
import { hero, person, socials } from "@/data/portfolio";
import type { CvLink } from "@/lib/cv";

/** The first screen: the name, the portrait and the way in. */
export function Hero({ cvLink }: { cvLink: CvLink }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero has-portrait">
      <div className="wrap">
        <div className="hero-in">
          <h1 id="hero-title" className="display-1 hero-name">
            <span className="block">{person.givenName}</span>{" "}
            <span className="block">{person.familyName}</span>
          </h1>

          <div className="hero-text">
            <p className="mt-6 text-xl font-bold leading-snug lg:mt-8 lg:text-[1.375rem]">
              {person.field} researcher, and{" "}
              <span className="whitespace-nowrap">{person.jobTitle}</span> of {person.company}
            </p>
            <p className="lead mt-3">{hero.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {hero.primaryActions.map((action, index) => (
                <ButtonLink
                  key={action.href}
                  href={action.href}
                  variant={index === 0 ? "fill" : "line"}
                >
                  {action.label}
                </ButtonLink>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
              {cvLink.available ? (
                <a href={cvLink.href} download className="link">
                  {cvLink.label}
                </a>
              ) : null}
              <SocialLinks links={socials.filter((social) => social.featured)} />
            </div>
          </div>

          <PortraitPlate develop sizes="(min-width: 60rem) min(44vw, 632px), 80vw" />
        </div>
      </div>
    </section>
  );
}
