import './Hero.css'

const PAW_PRINTS = [
  [4,   8,   52, -25, 0.0, 5.2, 8,  -12, 0.07, 0.14],
  [12,  72,  36, 15,  0.8, 6.1, -6, -10, 0.05, 0.10],
  [20,  18,  44, 40,  1.6, 4.8, 10, -8,  0.06, 0.12],
  [8,   45,  28, -10, 2.4, 7.0, -8, -14, 0.04, 0.09],
  [28,  88,  48, 30,  0.3, 5.5, 6,  -10, 0.07, 0.13],
  [78,  6,   56, -35, 1.1, 4.6, -10,-12, 0.08, 0.15],
  [88,  55,  32, 20,  2.0, 6.3, 8,  -9,  0.05, 0.11],
  [92,  80,  44, -15, 0.6, 5.8, -7, -11, 0.06, 0.12],
  [72,  82,  38, 25,  1.8, 4.9, 9,  -8,  0.05, 0.10],
  [82,  25,  60, 10,  0.2, 6.5, -6, -15, 0.09, 0.16],
  [65,  12,  30, -40, 1.4, 5.0, 7,  -9,  0.04, 0.09],
  [55,  90,  46, 35,  2.6, 6.8, -9, -12, 0.06, 0.12],
  [42,  5,   34, -20, 0.9, 5.3, 8,  -10, 0.05, 0.11],
  [35,  60,  22, 45,  3.0, 7.2, -5, -8,  0.03, 0.07],
  [50,  40,  18, -30, 1.7, 4.7, 6,  -7,  0.03, 0.06],
  [96,  40,  26, 15,  2.3, 5.9, -7, -11, 0.04, 0.08],
  [2,   30,  20, -45, 3.5, 6.0, 5,  -9,  0.03, 0.07],
  [60,  65,  40, 20,  0.5, 5.7, -8, -13, 0.05, 0.10],
]

const PawSVG = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill={color} xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="65" rx="22" ry="18" />
    <ellipse cx="22" cy="38" rx="10" ry="12" transform="rotate(-15 22 38)" />
    <ellipse cx="38" cy="28" rx="9" ry="11" transform="rotate(-5 38 28)" />
    <ellipse cx="62" cy="28" rx="9" ry="11" transform="rotate(5 62 28)" />
    <ellipse cx="78" cy="38" rx="10" ry="12" transform="rotate(15 78 38)" />
  </svg>
)

const Hero = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/447957213049?text=Hi%20Sweets%20Dog%20Grooming!%20I%27d%20like%20to%20book%20an%20appointment%20for%20my%20dog.", '_blank')
  }

  return (
    <section id="home" className="hero">
      {/* Ambient orbs */}
      <div className="hero__ambient">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>

      {/* Purple SVG paw prints */}
      <div className="hero__paw-layer" aria-hidden="true">
        {PAW_PRINTS.map(([left, top, size, rot, delay, dur, dx, dy, oStart, oEnd], i) => (
          <div
            key={i}
            className="hero__paw-print"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              '--r': `${rot}deg`,
              '--dx': `${dx}px`,
              '--dy': `${dy}px`,
              '--o-start': oStart,
              '--o-end': oEnd,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
            }}
          >
            <PawSVG size={size} color="var(--purple-light)" />
          </div>
        ))}
      </div>

      <div className="container hero__inner">

        {/* LEFT — text content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            <span>Bristol's Premium Dog Groomers</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-script">Where Every Dog</span>
            <span className="hero__title-main">Deserves To Feel</span>
            <span className="hero__title-accent">Extraordinary</span>
          </h1>

          <p className="hero__subtitle">
            Professional dog grooming in Ashton, Bristol. Over 20 years of combined experience,
            natural plant-based products, and a salon your dog will actually love.
          </p>

          <div className="hero__cta-group">
            <button className="btn-whatsapp hero__whatsapp-btn" onClick={handleWhatsApp}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>Book via WhatsApp</span>
            </button>
            <a href="#services" className="btn-outline">
              <span>Explore Services</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">20+</span>
              <span className="hero__stat-label">Years Experience</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">100%</span>
              <span className="hero__stat-label">Natural Products</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">5★</span>
              <span className="hero__stat-label">Rated Salon</span>
            </div>
          </div>
        </div>

        {/* RIGHT — dog photo + logo badge */}
        <div className="hero__visual">
          <div className="hero__photo-wrap">

            {/* Rotating ring behind photo */}
            <div className="hero__photo-ring hero__photo-ring--outer"></div>
            <div className="hero__photo-ring hero__photo-ring--inner"></div>

            {/* Main dog portrait */}
            <div className="hero__photo-frame">
              <img
                src="/hero-dog.jpg"
                alt="Happy groomed dog at Sweets Dog Grooming"
                className="hero__photo"
              />
              {/* Subtle purple tint overlay */}
              <div className="hero__photo-tint"></div>
            </div>

            {/* Logo badge floating bottom-left */}
            <div className="hero__logo-badge">
              <img src="/logo.jpg" alt="Sweets Dog Grooming logo" className="hero__logo-badge-img" />
              <div className="hero__logo-badge-text">
                <span>Sweets</span>
                <span>Dog Grooming</span>
              </div>
            </div>

            {/* Floating stat pill top-right */}
            <div className="hero__photo-pill">
              <span className="hero__photo-pill-icon">🐾</span>
              <div>
                <div className="hero__photo-pill-number">5.0</div>
                <div className="hero__photo-pill-label">Google Rating</div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero
