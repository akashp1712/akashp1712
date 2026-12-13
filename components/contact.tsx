import Link from "next/link";
import InteractiveIcon from "./interactive-icon";
import CopyEmail from "./copy-email";

const email = "akashp1712@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="home-col studio-contact" aria-labelledby="contact-heading">
      <div className="studio-contact-inner">
        <div className="studio-contact-copy">
          <h2 id="contact-heading">Say hello.</h2>
          <p>For engineering roles, open-source collaborations or questions about my work, drop me an email. For paid projects, see the engagement options.</p>
        </div>
        <div className="studio-contact-method">
          <a className="studio-email-address" href={`mailto:${email}`}>
            <span>{email}</span><InteractiveIcon name="external" size={21} />
          </a>
          <div className="studio-contact-tools">
            <CopyEmail email={email} />
            <Link href="/work-with-me" className="hero-work-link"><InteractiveIcon name="contact" size={16} />Work with me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
