
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Services from './components/Services';
import About from './components/About';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
    <div className="concept-notice">
  Independent website concept · Not the official store website
</div>
      <Navbar />
            <main>
        <Hero />
        <Collections />
        <About />
        <Services />
        <VisitUs />
      </main>

      <Footer />
    </>
  );
}

export default App;
