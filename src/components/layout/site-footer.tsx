import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link href="/" className="brand brand-light">KAHAF <span>FASHION</span></Link>
        <p>Style beyond ordinary.</p>
      </div>
      <div>
        <h3>Explore</h3>
        <Link href="/shop">Shop</Link>
        <Link href="/collections">Collections</Link>
        <Link href="/about">About</Link>
      </div>
      <div>
        <h3>Services</h3>
        <Link href="/custom-design">Custom design</Link>
        <Link href="/contact">Contact</Link>
        <a href="https://wa.me/919867495547" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
      <div>
        <h3>Legal</h3>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms">Terms</Link>
        <a href="mailto:kahaffashion657@gmail.com">kahaffashion657@gmail.com</a>
      </div>
      <p className="copyright">© 2026 Kahaf Fashion</p>
    </footer>
  );
}
