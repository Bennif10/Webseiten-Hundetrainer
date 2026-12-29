import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { siteConfig } from "@/config/site";
import { guidingQuote } from "@/data/needs";

export function QuoteBand() {
  return (
    <section className="overflow-x-clip">
      <Container>
        <div className="relative pt-20 lg:pt-32">
          <Leash d="M90 0 C90 30 97 40 97 60 C97 80 101.8 80 101.8 100" mobile="M103 0 V100" />
          <figure className="lg:max-w-[84%]">
            <blockquote className="text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
              {guidingQuote.lines.map((line, i) => (
                <span key={line} className={i === 0 ? "block" : "mt-4 block text-bark-600"}>
                  {line}
                </span>
              ))}
            </blockquote>
            <figcaption className="mt-8 font-serif text-xl text-ink-muted">{siteConfig.claim}</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
