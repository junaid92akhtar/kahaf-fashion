import Image from "next/image";
import Link from "next/link";
import { LiveProducts } from "@/components/store/live-products";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export default function Home() {
  return (
    <>
      <div className="announcement" style={{height:34,display:"grid",placeItems:"center",background:"#321b55",color:"#fff",fontSize:12}}>Discover our latest collection · Custom designs available</div>
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">Kahaf Fashion · 2026</p>
          <h1>Define <span>your style.</span></h1>
          <p className="hero-text">Discover refined embroidery, bespoke embellishments and handcrafted details designed to make every outfit distinctly yours.</p>
          <div className="hero-actions">
            <Link href="/shop" className="button-primary">Explore collection</Link>
            <Link href="/about" className="button-secondary">Discover our craft</Link>
          </div>
        </div>
        <div className="hero-visual">
          <Image src="/images/home page photo.png.jpg" alt="Kahaf Fashion editorial" fill priority sizes="42vw" />
        </div>
      </section>
      <section className="section" id="featured">
        <div className="section-heading"><div><p>Selected pieces</p><h2>Featured Collection</h2></div><Link href="/shop" className="button-secondary">View all</Link></div>
        <LiveProducts limit={8} />
      </section>
      <section className="section">
        <div className="section-heading"><div><p>Explore</p><h2>Shop by craft</h2></div></div>
        <div className="categories">
          {[["Zari Work","01"],["Hand Work","02"],["Neckline Design","03"],["Sleeve Work","04"]].map(([title,number]) => <Link href="/shop" key={title} className="category-card"><div><span>{number}</span><h3>{title}</h3></div></Link>)}
        </div>
      </section>
      <section className="craft-section">
        <div className="craft-image" role="img" aria-label="Handcrafted fashion detail" />
        <div className="craft-copy"><p className="hero-kicker">Our craft</p><h2>Details that define you.</h2><p>Our custom work includes zari work, handwork, neckline designs, sleeve work and decorative borders. Share your own idea and we can help discuss the available options.</p><Link href="/custom-design" className="button-secondary" style={{width:"fit-content",marginTop:20}}>Create your design</Link></div>
      </section>
      <section className="custom-banner">
        <div><h2>Your Vision.<br/>Our Craft.</h2><p>Have a design in mind? Let&apos;s bring your idea to life.</p><a className="button-primary" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Kahaf Fashion! I am interested in discussing a custom design.")}`} target="_blank" rel="noopener noreferrer">Create your custom design</a></div>
      </section>
    </>
  );
}
