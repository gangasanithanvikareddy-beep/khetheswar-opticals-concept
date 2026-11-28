
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">
          EYEWEAR · VISION · PERSONAL STYLE
        </span>

        <h1>
          A clearer view.
          <br />
          <span>A finer you.</span>
        </h1>

        <p className="hero-description">
          Discover eyewear that brings comfort, clarity
          and character together. Find a pair that feels
          unmistakably yours.
        </p>

        <div className="hero-actions">
          <a href="#collections" className="button-primary">
            Explore collections <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="button-text">
            Discover our story
          </a>
        </div>

        <div className="hero-bottom">
          <span>CRAFTED FOR YOUR EVERYDAY</span>
          <a href="#collections">
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1200&q=85"
          alt="Elegant eyewear displayed in a warm editorial setting"
        />
        <div className="image-caption">
          <span>THE ART OF SEEING</span>
          <span>01 / 05</span>
        </div>
      </div>
    </section>
  );
}
