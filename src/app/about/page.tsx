import type { Metadata } from "next";

export const metadata: Metadata = { title:"About", description:"The Kahaf Fashion brand story and approach to custom craftsmanship." };

export default function AboutPage() {
  return (
    <section className="craft-section">
      <div className="craft-copy"><p className="hero-kicker">About Kahaf Fashion</p><h2>Style with intention.</h2><p>Kahaf Fashion believes every outfit should feel personal. We create distinctive details through zari work, handwork, neckline designs, sleeve work, borders and custom embellishments.</p><p>Share your own design or requirement and let us discuss a look made around your vision.</p></div>
      <div className="craft-image" style={{backgroundImage:'url("/images/about img.jpg")'}} />
    </section>
  );
}
