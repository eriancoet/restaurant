import { useRef } from 'react'
import { BookingForm } from './components/BookingForm'
import { GalleryItem } from './components/GalleryItem'
import { MenuCard } from './components/MenuCard'
import { SectionHeader } from './components/SectionHeader'
import { WhatsAppButton } from './components/WhatsAppButton'
import { useGsapScroll } from './hooks/useGsapScroll'

const heroTitle = ['Le', 'Petit', 'Zest', 'Café']
const heroTagline = ['Bringing', 'a', 'little', 'zest', 'to', 'the', 'Lowveld', 'lifestyle', '🍊']

const menuItems = [
  {
    title: 'Golden Breakfast Plate',
    description: 'Farm eggs, grilled tomato, herbed mushrooms, citrus butter toast and warm Lowveld relish.',
    price: 'R96',
    note: 'Breakfast',
    image: '/images/breakfast-plate.webp',
  },
  {
    title: 'Harvest Lunch Board',
    description: 'A hearty board of seasonal produce, cheeses, seeded breads, pickles and house preserves.',
    price: 'R128',
    note: 'Lunch',
    image: '/images/lunch-board.webp',
  },
  {
    title: 'Espresso & Orange Cream',
    description: 'Deep espresso, soft cream and a fine lift of orange zest for slow afternoon sipping.',
    price: 'R54',
    note: 'Coffee',
    image: '/images/citrus-detail.webp',
  },
  {
    title: 'Fresh Zest Press',
    description: 'Orange, mango, ginger, mint and lime poured over ice with a sun-bright finish.',
    price: 'R62',
    note: 'Fresh Juices',
    image: '/images/fresh-juice.webp',
  },
]

const galleryImages = [
  { src: '/images/outdoor-seating.webp', alt: 'Sunlit outdoor seating at Le Petit Zest Café', size: 'gallery-tall' },
  { src: '/images/cozy-table.webp', alt: 'Warm café table setting with natural textures', size: 'gallery-wide' },
  { src: '/images/sunlit-lounge.webp', alt: 'Sunlit interior lounge with relaxed Lowveld mood', size: '' },
  { src: '/images/lunch-board.webp', alt: 'Hearty lunch board with fresh produce', size: '' },
  { src: '/images/breakfast-plate.webp', alt: 'Golden breakfast plate with café garnish', size: 'gallery-wide' },
  { src: '/images/fresh-juice.webp', alt: 'Fresh citrus juice on a café table', size: '' },
]

const openHours = [
  { day: 'Monday - Friday', hours: '07:00 - 16:00' },
  { day: 'Saturday', hours: '08:00 - 15:00' },
  { day: 'Sunday', hours: '08:00 - 14:00' },
]

export default function App() {
  const appRef = useRef<HTMLDivElement>(null)
  useGsapScroll(appRef)

  return (
    <div ref={appRef} className="min-h-screen bg-surface text-brand-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header" data-nav>
        <nav className="container nav-inner" aria-label="Primary navigation">
          <a href="#hero" className="brand-lockup" aria-label="Le Petit Zest Café home">
            <img src="/images/logo.jpg" alt="" className="brand-mark" loading="eager" />
            <span>
              <span className="brand-name">Le Petit Zest</span>
              <span className="brand-place">Mbombela Café</span>
            </span>
          </a>
          <div className="nav-links" aria-label="Page sections">
            <a href="#about">Story</a>
            <a href="#menu">Menu</a>
            <a href="#reserve">Reserve</a>
            <a href="#visit">Visit</a>
          </div>
          <a href="#reserve" className="nav-cta">
            Book a Table
          </a>
        </nav>
      </header>

      <main id="main">
        <section id="hero" className="hero">
          <div
            className="hero-background parallax-layer"
            style={{ backgroundImage: "url('/images/hero-cafe.webp')" }}
            aria-hidden="true"
          />
          <div className="hero-vignette" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow hero-eyebrow">Golden hour hospitality in the Lowveld</p>
            <h1 className="hero-title" aria-label="Le Petit Zest Café">
              {heroTitle.map((word) => (
                <span key={word} className="hero-title-word">
                  {word}
                </span>
              ))}
            </h1>
            <p className="hero-copy">
              {heroTagline.map((word, index) => (
                <span key={`${word}-${index}`} className="hero-tagline-word">
                  {word}
                  {index < heroTagline.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>
            <div className="hero-actions">
              <a href="#reserve" className="button button-primary">
                Book a Table
              </a>
              <a href="#menu" className="button button-secondary">
                Explore Menu
              </a>
            </div>
          </div>
          <div className="hero-card reveal">
            <span>Today at The Square</span>
            <strong>Fresh juice, warm plates, slow coffee</strong>
          </div>
        </section>

        <section id="about" className="section story-section">
          <div className="container story-grid">
            <SectionHeader
              eyebrow="Our Story"
              title="Where wholesome, hearty food meets the relaxed Lowveld lifestyle."
              description="Le Petit Zest Café is built around generous plates, citrus-bright details and the unhurried grace of Mbombela mornings."
            />
            <div className="story-copy reveal">
              <p>
                We cook for the kind of day that starts in warm light and lingers. Breakfasts are hearty, lunches are colourful, coffee is poured with care, and every table has a little Lowveld sunshine tucked into it.
              </p>
              <p>
                Inspired by refined hospitality and softened by local ease, the café pairs polished detail with natural textures: timber, linen, citrus, greenery and the golden hush of a long afternoon.
              </p>
            </div>
            <figure className="story-image reveal">
              <img src="/images/citrus-detail.webp" alt="Fresh citrus detail at Le Petit Zest Café" loading="lazy" />
            </figure>
          </div>
        </section>

        <section id="menu" className="section menu-section">
          <div className="container">
            <SectionHeader
              eyebrow="Signature Menu"
              title="Breakfast, lunch, coffee and juices with a sunlit Lowveld soul."
              description="A preview of the café favourites: fresh, generous, and finished with the quiet elegance of a destination hospitality room."
            />
            <div className="menu-grid stagger-group">
              {menuItems.map((item) => (
                <MenuCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section interior-section" aria-labelledby="interior-title">
          <div className="container interior-grid">
            <div className="interior-panel reveal">
              <p className="eyebrow">Interior Experience</p>
              <h2 id="interior-title">Soft light, warm wood, and the feeling that there is nowhere else to hurry to.</h2>
              <p>
                Settle into a room designed for lingering: relaxed café tables, glowing textures and a sunny Lowveld rhythm that carries from early coffee to late lunch.
              </p>
            </div>
            <figure className="interior-image interior-main reveal">
              <img src="/images/sunlit-lounge.webp" alt="Sunlit lounge interior at Le Petit Zest Café" loading="lazy" />
            </figure>
            <figure className="interior-image interior-offset reveal">
              <img src="/images/cozy-table.webp" alt="Cozy table setting inside the café" loading="lazy" />
            </figure>
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <div className="container">
            <SectionHeader
              eyebrow="Gallery"
              title="A sunny café mood, framed like a slow afternoon."
              description="Lifestyle moments, café textures and fresh plates arranged in a warm editorial rhythm."
            />
            <div className="gallery-grid stagger-group">
              {galleryImages.map((image) => (
                <GalleryItem key={image.src} src={image.src} alt={image.alt} size={image.size} />
              ))}
            </div>
          </div>
        </section>

        <section id="reserve" className="section reservation-section">
          <div className="container reservation-grid">
            <div className="reservation-copy reveal">
              <p className="eyebrow">Reservations</p>
              <h2>Reserve your table for breakfast, lunch, or a golden-hour coffee.</h2>
              <p>
                Plan a slow morning, a generous catch-up, or a sunny Lowveld lunch at The Square. We will keep a warm table ready.
              </p>
              <div className="citrus-motif" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            <BookingForm />
          </div>
        </section>

        <section className="section team-section">
          <div className="container team-grid">
            <figure className="team-image reveal">
              <img src="/images/outdoor-seating.webp" alt="Welcoming outdoor seating at the café" loading="lazy" />
            </figure>
            <div className="team-copy reveal">
              <p className="eyebrow">Hospitality</p>
              <h2>Welcoming, attentive, and easy in the way only the Lowveld can be.</h2>
              <p>
                Our team brings a generous table spirit to every visit: polished enough for a special outing, relaxed enough to become your weekday ritual.
              </p>
            </div>
          </div>
        </section>

        <section id="visit" className="section visit-section">
          <div className="container">
            <SectionHeader
              eyebrow="Visit Us"
              title="Find us at The Square on Sitrus Crescent."
              description="Come for fresh food, bright juices, thoughtful coffee and the kind of hospitality that makes the day feel softer."
            />
            <div className="visit-grid">
              <div className="visit-details reveal">
                <div>
                  <span className="overline">Address</span>
                  <p>The Square, 13 Sitrus Cres, Mbombela, 1200</p>
                </div>
                <div>
                  <span className="overline">Phone</span>
                  <a href="tel:0827901039">082 790 1039</a>
                </div>
                <div>
                  <span className="overline">Opening Hours</span>
                  {openHours.map((entry) => (
                    <p className="hours-row" key={entry.day}>
                      <strong>{entry.day}</strong>
                      <span>{entry.hours}</span>
                    </p>
                  ))}
                </div>
              </div>
              <div className="map-placeholder reveal" role="img" aria-label="Map placeholder for Le Petit Zest Café at The Square in Mbombela">
                <span>The Square</span>
                <strong>13 Sitrus Cres</strong>
                <small>Mbombela, 1200</small>
              </div>
              <form className="contact-form reveal" aria-label="Contact form" onSubmit={(event) => event.preventDefault()}>
                <p className="eyebrow">Contact</p>
                <h3>Send a note</h3>
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" />
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={4} />
                <button type="submit" className="button button-primary">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-brand">Le Petit Zest Café</p>
            <p>The Square, 13 Sitrus Cres, Mbombela, 1200</p>
            <a href="tel:0827901039">082 790 1039</a>
          </div>
          <div className="footer-links" aria-label="Social media links">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              Instagram
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              Facebook
            </a>
            <a href="#reserve">Reservations</a>
          </div>
          <p>© 2026 Le Petit Zest Café. Bringing a little zest to the Lowveld lifestyle.</p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  )
}
