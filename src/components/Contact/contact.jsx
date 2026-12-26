import SectionHeading from "../SectionHeading/SectionHeading";
import "./contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <SectionHeading
          first="Let's build"
          accent="something together."
          accentColor="gold"
          align="center"
        />
        <p className="contact-description">
          Have an idea, an opportunity, or just want to talk about software and
          technology? Feel free to reach out.
        </p>

        <a className="contact-email" href="mailto:ibrahimthebty@gmail.com">
          ibrahimthebty@gmail.com
        </a>

        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            className="contact-social-link"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            className="contact-social-link"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div
        className="thank-you-band"
        role="img"
        aria-label="Thank you for visiting"
      >
        <div className="thank-you-track" aria-hidden="true">
          {[0, 1].map((repeat) => (
            <div className="thank-you-group" key={repeat}>
              <span>THANK YOU FOR VISITING!</span>
              <span className="thank-you-star">★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
