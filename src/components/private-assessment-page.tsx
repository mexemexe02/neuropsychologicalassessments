import Link from "next/link";
import { AssessmentTopicNav } from "@/components/assessment-topic-nav";
import { ConsultationCta } from "@/components/consultation-cta";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { assessmentSteps } from "@/lib/content";
import {
  privateAssessmentAreaNote,
  privateAssessmentFeeNote,
  privateAssessmentPlaceholders,
  type PrivateAssessmentPage,
} from "@/lib/private-assessments";
import { breadcrumbJsonLd, faqItemsJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

/** Shared layout for the three draft private-assessment pages. */
export function PrivateAssessmentPageView({
  page,
}: {
  page: PrivateAssessmentPage;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Assessments", path: "/assessments" },
          { name: page.title, path: page.path },
        ])}
      />
      <JsonLd data={faqItemsJsonLd(page.faqs)} />

      <PageHero
        eyebrow={page.eyebrow}
        title={<>{page.title}</>}
        longTitle
        intro={
          <>
            <p className="lead">{page.lead}</p>
            {page.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </>
        }
        actions={
          <>
            <a href={site.phoneHref} className="button">
              Call or text {site.phone} <ArrowUpRight />
            </a>
            <a href={`mailto:${site.email}`} className="text-link">
              Email the practice <ArrowUpRight />
            </a>
          </>
        }
      />

      <AssessmentTopicNav active={page.id} />

      <section className="section section--soft">
        <div className="shell split-grid">
          <Reveal>
            <h2>{page.whoTitle}</h2>
          </Reveal>
          <Reveal className="intro-copy" delay={80}>
            {page.who.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            <p>{privateAssessmentAreaNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell split-grid">
          <Reveal>
            <h2>{page.exploreTitle}</h2>
          </Reveal>
          <Reveal delay={80}>
            <ul className="detail-list">
              {page.explore.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="shell split-grid">
          <Reveal>
            <h2>{page.helpTitle}</h2>
          </Reveal>
          <Reveal delay={80}>
            <ul className="detail-list">
              {page.help.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell split-grid">
          <Reveal>
            <h2>{page.prepareTitle}</h2>
          </Reveal>
          <Reveal delay={80}>
            <ul className="detail-list">
              {page.prepare.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="shell intro-copy intro-copy--narrow">
          <Reveal>
            <h2>Booking a private assessment</h2>
            <p>
              You can contact the practice directly. A physician&apos;s referral
              may not always be required. Please contact us to discuss your
              specific situation.
            </p>
            <ol className="private-assessment-steps">
              {assessmentSteps.map((step) => (
                <li key={step.number}>
                  <strong>{step.title}.</strong> {step.text}
                </li>
              ))}
            </ol>
            <p className="placeholder-note">{privateAssessmentPlaceholders.timeline}</p>
            <p>{privateAssessmentFeeNote}</p>
            <p className="ranking-links ranking-links--after">
              <a href={site.phoneHref}>Call or text {site.phone}</a>
              <a href={`mailto:${site.email}`}>Email {site.email}</a>
              <Link href="/contact">Book a Free 15-Minute Consultation</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell content-header">
          <Reveal>
            <h2>Frequently asked questions</h2>
          </Reveal>
          <Reveal delay={80}>
            <FaqList items={page.faqs} />
          </Reveal>
        </div>
      </section>

      <ConsultationCta
        eyebrow=""
        title="Wondering whether an assessment is appropriate?"
        text="You do not need to know exactly which type of assessment you require before contacting us. During a complimentary 15-minute consultation, you can briefly describe your concerns, ask questions about the process, and discuss whether an assessment through our practice may be an appropriate next step."
      />
    </>
  );
}
