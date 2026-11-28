import { MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function VisitUs() {
  return (
    <section className="visit-section section-padding" id="visit">
      <div className="visit-content">
        <span className="eyebrow">COME SAY HELLO</span>

        <h2>
          Your next favourite
          <br />
          pair is <em>closer.</em>
        </h2>

        <p>
          Visit us in Abids, Hyderabad, and explore
          eyewear in person.
        </p>

        <div className="visit-details">
          <div>
            <MapPin size={19} />
            <div>
              <strong>Find our store</strong>
              <span>Abids, Hyderabad, Telangana</span>
            </div>
          </div>

          <div>
            <Clock size={19} />
            <div>
              <strong>Store hours</strong>
              <span>Please contact the store for current timings.</span>
            </div>
          </div>

          <div>
            <MessageCircle size={19} />
            <div>
              <strong>WhatsApp enquiries</strong>
              <span>Ask about products and availability.</span>
            </div>
          </div>
        </div>

        <div className="visit-actions">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Shree+Khetheswar+Opticals+Abids+Hyderabad"
            target="_blank"
            rel="noreferrer"
            className="button-primary"
          >
            Get directions <ArrowUpRight size={17} />
          </a>

          <a
            href="https://wa.me/919989657657"
            target="_blank"
            rel="noreferrer"
            className="button-text"
          >
            WhatsApp us <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="visit-visual">
        <div className="visit-visual-inner">
          <span>KHETHESWAR OPTICALS</span>
          <h3>See you<br /><em>soon.</em></h3>
          <p>ABIDS · HYDERABAD</p>
        </div>
      </div>
    </section>
  );
}