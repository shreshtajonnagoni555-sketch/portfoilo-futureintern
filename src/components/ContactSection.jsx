const ContactSection = () => {
  return (
    <section className="section" id="contact">
      <div className="section-title">Contact</div>
      <h2 className="section-heading">Let’s build something great together.</h2>
      <div className="contact-card">
        <form className="contact-form">
          <div className="input-group">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your name" />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="input-group">
            <label htmlFor="subject">Subject</label>
            <input id="subject" type="text" placeholder="Project inquiry" />
          </div>
          <div className="textarea-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="Tell me about your project."></textarea>
          </div>
          <button type="submit" className="btn primary">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
