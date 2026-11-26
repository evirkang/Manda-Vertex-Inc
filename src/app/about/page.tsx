import { CtaSection } from "@/components/layout/cta-section";
import { PageHero } from "@/components/layout/page-hero";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { company, getLocationLine } from "@/data/company";
import { deliveryApproachSteps, principles } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Amanda Vertex Inc. | Calgary Technology Company",
  description:
    "Learn about Amanda Vertex Inc., a Calgary technology company focused on AI chatbots, integrations, CRM development and digital products.",
  path: "/about",
});

const focusAreas = [
  "Conversational AI",
  "Business Application Integration",
  "Workflow Automation",
  "CRM Development",
  "Digital Product Engineering",
];

export default function AboutPage() {
  const aboutLead = company.showFederallyIncorporated
    ? "Amanda Vertex Inc. is a Calgary-based, federally incorporated technology startup focused on advanced AI-powered solutions and custom software development."
    : "Amanda Vertex Inc. is a Calgary-based technology company focused on advanced AI-powered solutions and custom software development.";

  return (
    <>
      <PageHero
        eyebrow="ABOUT AmANDA VERTEX"
        title="Technology Built Around Practical Business Needs"
        description={aboutLead}
        imageSrc="https://images.pexels.com/photos/15099677/pexels-photo-15099677.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Sikh Indian professional in a suit, shown as a representative stock portrait"
        visualVariant="about"
        imageCaption={
          <>
            Representative stock portrait, not the founder. Photo by{" "}
            <a
              href="https://www.pexels.com/@worldsikhorg/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              World Sikh Organization of Canada
            </a>{" "}
            via Pexels.
          </>
        }
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title="Building Technology Around the Way Businesses Actually Work" />
          <div className="mt-6 max-w-3xl space-y-4 text-muted-foreground">
            <p>
              Amanda Vertex Inc. brings together conversational AI, business
              application integration, workflow automation, CRM development and
              digital product engineering.
            </p>
            <p>
              Led by founder {company.founderName}, the company aims to help
              businesses adopt technology that addresses practical operational
              challenges.
            </p>
            <p>
              We approach each engagement by understanding the client&apos;s
              workflow, defining measurable project requirements and developing
              solutions appropriate to the client&apos;s systems and goals.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface/40 py-16 sm:py-20">
        <Container>
          <SectionHeading title="What We Focus On" className="mb-8" />
          <figure className="mb-8 overflow-hidden rounded-2xl border border-border">
            <div className="relative aspect-[16/7]">
              <Image
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1600&q=85"
                alt="Software developer working at a computer"
                fill
                sizes="(max-width: 768px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
          </figure>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <li key={area} className="list-none">
                <Card>{area}</Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title="Based in Calgary, Built for Modern Businesses" />
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Amanda Vertex Inc. operates from {getLocationLine()} and works with
            organizations seeking practical technology solutions.
          </p>
        </Container>
      </section>

      {/* <section
        id="founder"
        className="border-y border-border bg-surface/30 py-16 sm:py-20 scroll-mt-24"
      >
        <Container className="max-w-4xl">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Meet {company.founderName}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {company.founderTitle}, {company.displayName}
            </p>
            <p className="mt-4 text-muted-foreground">
              {company.displayName} focuses on practical requirements, clear
              scope and technology that supports day-to-day operations. Founder
              qualifications and public profile details will be published only
              after verification against approved records.
            </p>
          </div>
        </Container>
      </section> */}

      
<section
  id="founder"
  className="border-y border-border bg-surface/30 py-16 sm:py-24 scroll-mt-24"
>
  <Container>
    <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

      {/* Founder Portrait */}
      <MotionReveal>
        <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-xl">
            <Image
              src="/founder.png"
              alt="Amandeep Kaur, Founder of Amanda Vertex Inc."
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>

          <div className="mt-5">
            <h3 className="text-2xl font-semibold">
              Amandeep Kaur
            </h3>
            <p className="mt-1 text-primary font-medium">
              Founder, {company.displayName}
            </p>
          </div>
        </div>
      </MotionReveal>

      {/* Founder Details */}
      <MotionReveal delay={0.1}>
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Leadership & Background
          </span>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Meet Amandeep Kaur
          </h2>

          <p className="mt-6 leading-7 text-muted-foreground">
            Amandeep Kaur is the founder of Amanda Vertex Inc. With an
            educational background spanning computer applications,
            computer science and business data analytics, she brings
            technical knowledge and analytical thinking to the
            company&apos;s approach to technology and digital solutions.
          </p>

          <p className="mt-4 leading-7 text-muted-foreground">
            Her professional experience as a Data Entry Operator at
            RGLIT provided exposure to data handling and operational
            processes. Combined with her academic qualifications,
            this background supports her interest in developing
            practical technology solutions aligned with business needs.
          </p>

          {/* Education */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold">
              Education & Qualifications
            </h3>

            <div className="mt-6 space-y-6">

              <div className="flex gap-4">
                <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-semibold">01</span>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Master of Science in Computer Science
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Guru Nanak Dev University, Amritsar
                  </p>
                  <p className="mt-1 text-sm font-medium text-primary">
                    Completed: May 2018
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-semibold">02</span>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Bachelor of Computer Applications
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Guru Nanak Dev University, Amritsar
                  </p>
                  <p className="mt-1 text-sm font-medium text-primary">
                    Completed: May 2016
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-semibold">03</span>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Diploma in Data Analytics for Business
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    St. Clair College
                  </p>
                  <p className="mt-1 text-sm font-medium text-primary">
                    Completed: August 2023
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Work Experience */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold">
              Professional Experience
            </h3>

            <Card className="mt-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h4 className="font-semibold text-foreground">
                    Data Entry Operator
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    RGLIT
                  </p>
                </div>

                <span className="text-sm font-medium text-primary">
                  September 2018 – December 2020
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Worked at RGLIT from September 19, 2018, to
                December 22, 2020, in the role of Data Entry Operator.
              </p>
            </Card>
          </div>

        </div>
      </MotionReveal>

    </div>
  </Container>
</section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title="Delivery Approach" className="mb-8" />
          <ol className="max-w-2xl space-y-3">
            {deliveryApproachSteps.map((step) => (
              <li
                key={step}
                className="flex gap-3 text-muted-foreground"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {step}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border bg-surface/40 py-16 sm:py-20">
        <Container>
          <SectionHeading title="Principles" className="mb-8" />
          <ul className="grid gap-5 md:grid-cols-2">
            {principles.map((item, index) => (
              <MotionReveal key={item.title} delay={index * 0.05}>
                <Card as="li" className="list-none">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              </MotionReveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection
        title="Let's Discuss Your Technology Project"
        description="Share your goals and systems—we'll outline how we can help and what discovery would cover."
        primaryLabel="Book a Discovery Call"
      />
    </>
  );
}
