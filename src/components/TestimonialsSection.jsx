import { testimonials } from '../data.js';

const TestimonialsSection = () => {
  return (
    <section className="section" id="testimonials">
      <div className="section-title">Testimonials</div>
      <h2 className="section-heading">What clients and teammates say.</h2>
      <div className="testimonial-slider">
        {testimonials.map((item) => (
          <article key={item.name} className="testimonial-card">
            <div className="testimonial-name">{item.name}</div>
            <div className="badge">{item.role}</div>
            <p>{item.comment}</p>
            <div className="project-meta">
              {Array.from({ length: item.rating }).map((_, index) => (
                <span key={index} className="badge">⭐</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
