
import Hero from "./Hero";
import Features from "./Features";
import Stats from "./Stats";
import Consultation from "./Consultation";
import Benefits from "./Benefits";
import Testimonials from "./Testimonials";
import Gaurantee from "./Gaurantee";
import FAQ from "./FAQ";
import Footer from "./Footer";

import "./style.css";
import Challenges from "./Challanges";

function App() {
  return (
    <div className="main-wrapper">
      
      {/* HERO SECTION */}
      <section className="section">
        <Hero />
      </section>

      {/* WHAT YOU'LL GET */}
      <section className="section">
        <Features />
      </section>

      <section className="section">
        <Challenges/>
      </section>
      
      {/* NUMBERS / STATS */}
      <section className="section">
        <Stats />
      </section>

      <section className="section">
       <Consultation/>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <Benefits />
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <Testimonials />
      </section>

      {/* MONEY BACK */}
      <section className="section">
        <Gaurantee />
      </section>

      {/* FAQ */}
      <section className="section">
        <FAQ />
      </section>

      {/* FOOTER CTA */}
      <Footer />

    </div>
  );
}

export default App;