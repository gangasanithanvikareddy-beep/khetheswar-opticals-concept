import { ArrowUpRight } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <h2>KHETHESWAR<span>.</span></h2>
          <p>OPTICALS · HYDERABAD</p>
        </div>

        <div className="footer-message">
          <h3>See the world<br />differently.</h3>
          <a href="#visit">
            Plan your visit <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Khetheswar Opticals. Concept website.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;