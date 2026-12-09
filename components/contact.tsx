import InteractiveIcon from "./interactive-icon";
import CopyEmail from "./copy-email";

const email = "akashp1712@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="home-col studio-contact" aria-labelledby="contact-heading">
      <div className="studio-contact-inner">
        <div className="studio-contact-copy">
          <h2 id="contact-heading">Say hello.</h2>
          <p>For engineering roles, open-source collaborations or questions about my work, drop me an email.</p>
        </div>
        <div className="studio-contact-method">
          <a className="studio-email-address" href={`mailto:${email}`}>
            <span>{email}</span><InteractiveIcon name="external" size={21} />
          </a>
          <div className="studio-contact-tools">
            <CopyEmail email={email} />
            <a href="/CV.pdf" className="studio-contact-resume"><InteractiveIcon name="writing" size={16} />View résumé</a>
          </div>
        </div>
      </div>
    </section>
  );
}
