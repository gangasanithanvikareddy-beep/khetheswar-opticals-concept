import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=1000&q=85"
          alt="Eyewear in a refined editorial setting"
        />
        <span className="about-image-label">
          EYEWEAR, WITH INTENTION
        </span>
      </div>

      <div className="about-content">
        <span className="eyebrow">THE WORLD OF EYEWEAR</span>

        <h2>
          See clearly.
          <br />
          <em>Feel yourself.</em>
        </h2>

        <p>
          Eyewear is more than a practical essential.
          It's part of how you experience the world
          and express your individuality.
        </p>

        <p>
          Explore different frames, discover your style
          and find eyewear that feels right for your
          everyday life.
        </p>

        <a href="#visit" className="about-link">
          Explore our world <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}