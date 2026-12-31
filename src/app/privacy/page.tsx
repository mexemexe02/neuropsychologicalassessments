import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy notice for the Center for Neuropsychology and Psychotherapy, including PHIPA rights, records, and how to contact the practice.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title={<>Your information deserves careful treatment.</>}
        intro="This notice explains how the practice handles personal health information and website inquiries. It is effective January 1, 2027."
      />

      <section className="section section--soft">
        <div className="shell privacy-copy">
          <aside>
            <strong>Effective January 1, 2027</strong>
            <p>
              Privacy contact: {site.name}, {site.addressLine1},{" "}
              {site.addressLine2}. Phone or text {site.phone}. Email{" "}
              {site.email}.
            </p>
          </aside>
          <article>
            <section>
              <h2>Who is responsible</h2>
              <p>
                Dr. Sylvie Sauriol and Sebastian Jose, Registered Psychotherapist
                (Qualifying), are the health information custodians for their own
                clients’ records. Each clinician is responsible for the personal
                health information of the people they serve.
              </p>
              <p>
                For privacy questions, contact the practice at {site.phone},{" "}
                {site.email}, or {site.addressLine1}, {site.addressLine2}.
              </p>
            </section>

            <section>
              <h2>Clinical records and website information</h2>
              <p>
                A clinical record is the file kept when a clinician provides
                assessment or psychotherapy. It can include history, findings,
                notes, reports, and related communications.
              </p>
              <p>
                This website provides general information about the practice. It
                does not create a clinical record by itself. Visiting the site,
                or sending a brief scheduling message, is not the same as
                starting care.
              </p>
              <p>
                This website is not medical advice, diagnosis, emergency
                support, or a substitute for professional care.
              </p>
            </section>

            <section>
              <h2>Collection, use, and disclosure</h2>
              <p>
                Ontario’s Personal Health Information Protection Act, 2004
                (PHIPA) applies to personal health information held by a health
                information custodian.
              </p>
              <p>
                When care begins, the clinician collects the information needed
                to provide assessment or psychotherapy, keep an accurate record,
                and meet professional duties. That information is used for those
                purposes.
              </p>
              <p>
                Information is shared only with consent, or where PHIPA or
                another law permits or requires disclosure. Examples already
                described on this site include sharing records with written
                consent, and the limits of confidentiality explained before
                services begin.
              </p>
            </section>

            <section>
              <h2>Consent, withdrawal, and substitute decision-makers</h2>
              <p>
                Under PHIPA, consent must be knowledgeable, relate to the
                information, and not be obtained by deception or coercion. You
                may give or withhold consent.
              </p>
              <p>
                You may withdraw consent by telling the clinician. Withdrawal
                does not undo a collection, use, or disclosure that already
                happened, and some legal exceptions can still apply.
              </p>
              <p>
                If a person is not capable of consenting, a substitute
                decision-maker may decide, following the order set out in PHIPA.
                A capable person aged 16 or older generally consents for
                themselves. For a child under 16, a parent or another authorized
                person may consent, subject to the exceptions in PHIPA.
              </p>
            </section>

            <section>
              <h2>Access and correction</h2>
              <p>
                You may ask to see or receive a copy of your personal health
                information. A written request is the formal route under PHIPA.
                The custodian generally has 30 days to respond, and may extend
                that time in limited cases if you are told in writing.
              </p>
              <p>
                Access can be refused in whole or in part where the law allows.
                PHIPA also limits access to some information, including raw data
                from psychological tests or assessments.
              </p>
              <p>
                If you believe a record is inaccurate or incomplete, you may ask
                in writing for a correction. A clinician does not have to change
                a professional opinion or observation made in good faith. If a
                correction is refused, you may ask that a statement of
                disagreement be attached to the record.
              </p>
              <p>
                A reasonable cost-recovery fee may be charged for copies. You
                will be given an estimate before a fee is charged.
              </p>
            </section>

            <section>
              <h2>Safeguards</h2>
              <p>
                PHIPA requires a custodian to take reasonable steps to protect
                personal health information against theft, loss, and
                unauthorized use or disclosure, and to protect records against
                unauthorized copying, modification, or disposal.
              </p>
            </section>

            <section>
              <h2>How long records are kept</h2>
              <p>
                The College of Psychologists and Behaviour Analysts of Ontario
                requires individual client records to be kept for at least 10
                years after the last professional contact, or 10 years after the
                client reaches age 18, whichever is later.
              </p>
              <p>
                The College of Registered Psychotherapists of Ontario requires a
                clinical record to be kept for at least 10 years from the last
                interaction with the client, or 10 years from the client’s 18th
                birthday, whichever is later.
              </p>
              <p>
                The College of Psychologists and Behaviour Analysts of Ontario
                also states that a registrant is not required to keep a record
                of an intake or screening call if no professional service was
                provided.
              </p>
            </section>

            <section>
              <h2>Privacy breaches</h2>
              <p>
                If personal health information is stolen or lost, or is used or
                disclosed without authority, PHIPA requires the custodian to
                notify the affected person at the first reasonable opportunity.
                The notice must say that the person may complain to the
                Information and Privacy Commissioner of Ontario.
              </p>
              <p>
                The Commissioner must also be notified when the circumstances
                set out in PHIPA and its regulation apply.
              </p>
            </section>

            <section>
              <h2>Phone, email, and text</h2>
              <p>
                You may call, text, or email the practice to ask about services
                or to arrange a complimentary 15-minute consultation. Please use
                those channels for scheduling and brief administrative messages.
              </p>
              <p>
                Email and text messaging may not be fully secure. Please do not
                send sensitive personal or health information by email or text.
              </p>
              <p>
                Contacting the practice does not by itself establish a
                clinician–client relationship.
              </p>
            </section>

            <section>
              <h2>Website hosting, logs, cookies, and analytics</h2>
              <p>
                This website is hosted on GitHub Pages. GitHub states that when
                a GitHub Pages site is visited, the visitor’s IP address is
                logged and stored for security purposes.
              </p>
              <p>
                The site code does not include an analytics service and does not
                set advertising or analytics cookies. A language preference may
                be stored in the browser’s local storage. Practice videos load
                from YouTube only after a visitor chooses to play them, using
                YouTube’s privacy-enhanced embed.
              </p>
            </section>

            <section>
              <h2>Questions and complaints</h2>
              <p>
                Please raise a privacy concern with the practice first, using
                the contact details above.
              </p>
              <p>
                If the concern is not resolved, you may contact the Information
                and Privacy Commissioner of Ontario:
              </p>
              <p>
                Information and Privacy Commissioner of Ontario
                <br />
                2 Bloor Street East, Suite 1400
                <br />
                Toronto, ON M4W 1A8
                <br />
                Toronto: 416-326-3333
                <br />
                Toll-free: 1-800-387-0073
                <br />
                TTY: 416-325-7539
                <br />
                Email: info@ipc.on.ca
                <br />
                Website:{" "}
                <a href="https://www.ipc.on.ca/">https://www.ipc.on.ca/</a>
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
