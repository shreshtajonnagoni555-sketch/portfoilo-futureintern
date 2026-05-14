const services = [
  { title: 'Web Development', description: 'Custom professional websites with modern frontend and performant experiences.' },
  { title: 'UI/UX Design', description: 'Premium interface design with strong usability and polished visual systems.' },
  { title: 'Frontend Development', description: 'Reactive UI development using React, modern CSS, and component design systems.' },
  { title: 'Responsive Websites', description: 'Devices-first websites that work beautifully on mobile, tablet, and desktop.' },
  { title: 'Full Stack Development', description: 'Integrated front-end and backend solutions with maintainable architecture.' },
];

const ServicesSection = () => {
  return (
    <section className="section" id="services">
      <div className="section-title">Services</div>
      <h2 className="section-heading">What I deliver for modern teams.</h2>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <h3 className="service-title">{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
