import { ArrowUpRight } from 'lucide-react';

const collections = [
  {
    number: '01',
    name: 'Optical Frames',
    description: 'Everyday clarity, effortless style.',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=900&q=85',
  },
  {
    number: '02',
    name: 'Sunglasses',
    description: 'A little shade. A lot of character.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85',
  },
  {
    number: '03',
    name: 'Contact Lenses',
    description: 'A clear view, your way.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85',
  },
];

export default function Collections() {
  return (
    <section className="collections section-padding" id="collections">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE OUR SELECTION</span>
          <h2>Find your <em>frame.</em></h2>
        </div>

        <p>
          Thoughtfully selected eyewear to complement
          your vision and personal style.
        </p>
      </div>

      <div className="collection-grid">
        {collections.map((item) => (
          <article className="collection-card" key={item.number}>
            <div className="collection-image">
              <img src={item.image} alt={item.name} />
              <span className="collection-number">{item.number}</span>
              <a href="#visit" className="collection-arrow" aria-label={`Enquire about ${item.name}`}>
                <ArrowUpRight size={20} />
              </a>
            </div>

            <div className="collection-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}