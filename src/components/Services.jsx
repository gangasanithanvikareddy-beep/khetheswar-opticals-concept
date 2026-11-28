import { Eye, Glasses, MapPin, ArrowUpRight } from 'lucide-react';

const services = [
  {
    number: '01',
    icon: Glasses,
    title: 'Discover Your Style',
    description:
      'Explore frame shapes, colours and designs that reflect your personal style.',
  },
  {
    number: '02',
    icon: Eye,
    title: 'Explore Lens Choices',
    description:
      'Discover different lens options for your everyday vision needs.',
  },
  {
    number: '03',
    icon: MapPin,
    title: 'Experience In Person',
    description:
      'Visit the store in Abids, Hyderabad, and explore eyewear up close.',
  },
];

export default function Services() {
  return (
    <section className="services-section section-padding" id="services">
      <div className="services-heading">
        <span className="eyebrow">THE EXPERIENCE</span>
        <h2>
          A little help at
          <br />
          <em>every step.</em>
        </h2>
        <p>
          From exploring styles to discovering lens options,
          make your eyewear journey your own.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span>{service.number}</span>
                <Icon size={25} strokeWidth={1.3} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <a href="#visit" aria-label={`Enquire about ${service.title}`}>
                Explore <ArrowUpRight size={16} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}