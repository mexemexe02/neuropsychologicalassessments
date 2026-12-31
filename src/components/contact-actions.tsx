import { Mail, Phone } from "@/components/icons";
import { site } from "@/lib/site";

/**
 * Direct contact card for /contact.
 * There is no form backend yet, so this card only offers real call and email actions.
 */
export function ContactActions() {
  return (
    <section
      id="request"
      className="contact-booking contact-actions"
      aria-labelledby="contact-actions-title"
    >
      <header className="booking-header">
        <div>
          <p className="eyebrow">Free 15-minute consultation</p>
          <h2 id="contact-actions-title">Call, text, or email.</h2>
        </div>
      </header>

      <p className="lead">
        A complimentary 15-minute consultation is the usual first step. You can
        briefly share what you are looking for, ask practical questions, and
        consider the next step. Please avoid sending sensitive health
        information by email or text.
      </p>

      <div className="contact-actions__buttons">
        {/* tel: opens the phone app on mobile; the number stays visible for desktop. */}
        <a className="button button--wide" href={site.phoneHref}>
          <Phone />
          Call or text {site.phone}
        </a>
        <a className="button button--light button--wide" href={`mailto:${site.email}`}>
          <Mail />
          Email the practice
        </a>
      </div>

      <p className="contact-actions__email">
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <p className="service-note">
        <strong>Hours</strong>
        <br />
        Monday to Saturday, 8:00 a.m. to 6:00 p.m.
        <br />
        Sunday closed
      </p>
    </section>
  );
}
