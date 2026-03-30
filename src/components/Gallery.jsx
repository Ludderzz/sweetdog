import './Gallery.css'

const galleryItems = [
  { src: '/src/assets/maltese.jpg',              breed: 'Maltese',              service: 'Full Groom',   size: 'large'  },
  { src: '/src/assets/pomeranian.jpg',           breed: 'Pomeranian',           service: 'Full Groom',   size: 'small'  },
  { src: '/src/assets/cocker_spaniel_1.jpg',     breed: 'Cocker Spaniel',       service: 'Full Groom',   size: 'small'  },
  { src: '/src/assets/cocker_spaniel_2.jpg',     breed: 'Cocker Spaniel',       service: 'Bath & Brush', size: 'medium' },
  { src: '/src/assets/cocker_spaniel_3.jpg',     breed: 'Cocker Spaniel',       service: 'Full Groom',   size: 'small'  },
  { src: '/src/assets/cockapoo_and_pug.jpg',     breed: 'Cockapoo & Pug',       service: 'Full Groom',   size: 'medium' },
  { src: '/src/assets/miniature_schnauzer.jpg',  breed: 'Miniature Schnauzer',  service: 'Full Groom',   size: 'small'  },
  { src: '/src/assets/springer_spaniel.jpg',     breed: 'Springer Spaniel',     service: 'Full Groom',   size: 'large'  },
]

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="gallery__header">
          <div className="section-label">Recent Work</div>
          <h2 className="gallery__title">
            Fresh From<br />
            <em>The Salon</em>
          </h2>
          <p className="gallery__subtitle">
            Every dog leaves looking — and feeling — absolutely incredible.
          </p>
        </div>

        <div className="gallery__grid">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`gallery__item gallery__item--${item.size}`}
            >
              <img
                src={item.src}
                alt={`${item.breed} — ${item.service} at Sweets Dog Grooming`}
                className="gallery__item-img"
                loading="lazy"
              />
              <div className="gallery__item-overlay">
                <span className="gallery__item-overlay-breed">{item.breed}</span>
                <span className="gallery__item-overlay-service">{item.service}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery__instagram-cta">
          <div className="gallery__instagram-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
          <div>
            <p className="gallery__instagram-text">See more transformations on our Instagram</p>
            <a
              href="https://www.instagram.com/sweetsdoggrooming"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery__instagram-link"
            >
              @sweetsdoggrooming →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
