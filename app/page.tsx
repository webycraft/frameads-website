const whatsappUrl =
  'https://wa.me/919497172383?text=Hi%20Frameads%20Photography%2C%20I%27m%20interested%20in%20your%20photography%20services.';

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="whatsapp-icon">
      <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4v.6c-.1.5-.3.9-.7 1.1-.5.3-1.1.4-1.7.2-1-.3-2.1-.8-3.2-1.8-1.3-1.2-2.1-2.7-2.3-3.6-.2-.7 0-1.3.3-1.9Z" fill="currentColor" />
    </svg>
  );
}

function PhotoArtwork() {
  return (
    <svg className="photo-art" viewBox="0 0 680 760" role="img" aria-label="Sunlit portrait in a warm, quiet studio">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e9ddca" />
          <stop offset="1" stopColor="#baa58d" />
        </linearGradient>
        <linearGradient id="light" x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff7e7" stopOpacity=".84" />
          <stop offset="1" stopColor="#d4b99a" stopOpacity=".08" />
        </linearGradient>
        <linearGradient id="dress" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#58534d" />
          <stop offset="1" stopColor="#292825" />
        </linearGradient>
      </defs>
      <rect width="680" height="760" fill="url(#wall)" />
      <path d="M0 0h366L122 492H0z" fill="url(#light)" />
      <path d="M78 0h194L0 535V176z" fill="#fff8e9" opacity=".13" />
      <path d="M454 0h226v760H454z" fill="#aa947c" opacity=".24" />
      <path d="M500 0h17v760h-17z" fill="#f6eee0" opacity=".2" />
      <ellipse cx="350" cy="697" rx="237" ry="42" fill="#51463c" opacity=".18" />
      <path d="M183 760c12-166 29-267 87-328 32-34 70-45 105-45s76 17 108 54c49 58 73 168 80 319H183Z" fill="url(#dress)" />
      <path d="M289 410c9-42 4-69-5-95l123 4c-15 35-12 75 5 108-38 36-84 39-123-17Z" fill="#ba8c6c" />
      <ellipse cx="347" cy="273" rx="99" ry="130" fill="#d5aa88" />
      <path d="M249 280c-20-114 29-175 100-179 75-4 119 49 98 163-15-24-27-59-32-90-42 37-100 47-164 37-1 26 1 48-2 69Z" fill="#292522" />
      <path d="M250 256c-18 9-23 34-9 49 7 8 16 9 24 6m173-55c19 4 27 28 16 45-5 8-14 12-23 10" fill="#d5aa88" />
      <path d="M315 275h2m64 0h2" stroke="#493a32" strokeWidth="6" strokeLinecap="round" />
      <path d="M346 281c-4 19-6 31 5 34m-24 24c16 10 33 10 49-1" fill="none" stroke="#9b6c55" strokeWidth="3" strokeLinecap="round" />
      <path d="M292 451c31 28 77 35 121 5" fill="none" stroke="#e1c5a9" strokeOpacity=".56" strokeWidth="2" />
      <path d="M0 592h163v168H0z" fill="#d9ccb8" opacity=".42" />
      <path d="M28 592h7v168h-7zm99 0h6v168h-6z" fill="#f4ecdd" opacity=".4" />
      <path d="M0 592h163v8H0z" fill="#eee4d3" opacity=".65" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="page-shell min-h-screen antialiased">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Frameads Photography home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-name">FRAMEADS <span>PHOTOGRAPHY</span></span>
        </a>
        <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">LET’S TALK <span>↗</span></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE NOTE FROM OUR STUDIO</p>
          <h1 id="hero-title">Something<br /><em>Beautiful</em><br />Is Coming<span className="period">.</span></h1>
          <p className="intro">The in-between glances. The happy tears.<br className="desktop-break" /> The feeling you’ll want to come back to.</p>
          <div className="hero-rule" />
          <div className="hero-bottom">
            <p className="tagline">Capturing moments.<br /><span>Creating memories.</span></p>
            <a className="contact-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> <span>Let’s make a memory</span><span className="button-arrow">↗</span>
            </a>
          </div>
          <p className="contact-note">Have a date in mind? We’d love to hear about it.</p>
        </div>

        <div className="hero-visual">
          <div className="photo-frame"><PhotoArtwork /></div>
          <div className="photo-caption"><span>01 / A MOMENT, KEPT</span><span>FRAMES THAT FEEL LIKE YOU</span></div>
          <div className="sun-stamp" aria-hidden="true"><span>MADE WITH<br />FEELING</span><b>✳</b></div>
          <div className="vertical-note">A NEW CHAPTER IS TAKING SHAPE <span>·</span> EST. WITH LOVE</div>
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} FRAMEADS PHOTOGRAPHY</span>
        <span className="footer-center">GOOD THINGS TAKE A LITTLE TIME</span>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">SAY HELLO <span>↗</span></a>
      </footer>
    </main>
  );
}
