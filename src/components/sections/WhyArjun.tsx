import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CircuitDivider } from "@/components/ui/CircuitDivider";

const points = [
  {
    title: "You talk to the person building it",
    body: "No account managers, no relay through a sales team. You work directly with the engineer who writes your code.",
  },
  {
    title: "Architecture first, templates never",
    body: "Every system is scoped around how your business actually operates — not bent to fit a pre-built theme.",
  },
  {
    title: "SEO built in, not bolted on",
    body: "Technical SEO, schema markup, and Core Web Vitals are part of the build from day one, not an afterthought you pay for later.",
  },
  {
    title: "Fixed scope, fixed price",
    body: "You get a clear quote before work starts, and a clear answer if scope changes — no surprise line items at delivery.",
  },
];

export function WhyArjun() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="mb-7 inline-block border border-gold-dim p-1.5">
              <Image
                src="/images/arjun-agnihotri.jpg"
                alt="Arjun Agnihotri, founder"
                width={720}
                height={720}
                className="size-32 object-cover sm:size-40"
              />
            </div>
            <Eyebrow>Why Work With Arjun</Eyebrow>
            <h2 className="text-balance mt-4 font-display text-3xl font-bold text-paper sm:text-4xl">
              Built by one engineer who answers his own phone.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Most agencies sell you a salesperson who then hands your project to a
              junior developer you never speak to. Here, you work directly with the
              person actually building your website, app, or software — with a real
              track record across Kanpur’s manufacturing, retail, and logistics
              businesses.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.08}>
              <div className="py-7 first:pt-0">
                <h3 className="font-display text-xl font-bold text-paper">
                  {point.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {point.body}
                </p>
              </div>
              {index < points.length - 1 && <CircuitDivider />}
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  );
}
