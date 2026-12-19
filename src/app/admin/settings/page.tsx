export default function SettingsPage() {
  return (
    <section className="section">
      <p className="hero-kicker">Admin</p>
      <h1 style={{fontFamily:"var(--font-space)",fontSize:48}}>Website settings</h1>
      <p>Configured values:</p>
      <ul>
        <li>WhatsApp number: 919867495547</li>
        <li>Contact email: kahaffashion657@gmail.com</li>
        <li>Existing Firebase project: kahaf-fashion</li>
      </ul>
      <p>Announcement and brand copy are implemented in the homepage and can be changed in code until a siteSettings editor is connected.</p>
    </section>
  );
}
