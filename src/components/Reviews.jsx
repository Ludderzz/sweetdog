import { useState } from 'react'
import './Reviews.css'

const reviews = [
  {
    name: 'Evelyn Rees',
    review: 'A very happy and well groomed bearded collie recommends this groomer. I think he was actually sad to leave! Great job for a fair price, we will definitely be back.',
    rating: 5,
    dog: '🐕 Bearded Collie',
  },
  {
    name: 'Fractal Cat',
    review: 'I took my dog Hamish for ultrasonic teeth cleaning. He had a fair build up of plaque. Megan worked wonders — virtually all gone in one visit. No injections and a fifth the price of the vet! Highly recommended.',
    rating: 5,
    dog: '🦷 Teeth Cleaning',
  },
  {
    name: 'Elaine Collingwood',
    review: 'Danni was amazing with Autumn as usual, giving her a lovely fringe cut. She always leaves looking and smelling absolutely gorgeous. Thank you so much.',
    rating: 5,
    dog: '✂️ Full Groom',
  },
  {
    name: 'Patrick McQueen',
    review: 'Managed to fit my dog in at short notice — really flexible and friendly. Great cut and the dog seems to have had a wonderful time. Will be a regular now!',
    rating: 5,
    dog: '📅 Short Notice',
  },
]

const Stars = ({ count = 5 }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
)

const Reviews = () => {
  const [active, setActive] = useState(0)

  return (
    <section id="reviews" className="reviews">
      <div className="reviews__ambient"></div>

      <div className="container">
        <div className="reviews__header">
          <div className="section-label">Happy Clients</div>
          <h2 className="reviews__title">
            What Dog Owners<br />
            <em>Are Saying</em>
          </h2>
        </div>

        <div className="reviews__featured">
          <div className="reviews__quote-mark">"</div>
          <p className="reviews__quote-text">{reviews[active].review}</p>
          <div className="reviews__quote-meta">
            <Stars />
            <span className="reviews__quote-name">{reviews[active].name}</span>
            <span className="reviews__quote-service">{reviews[active].dog}</span>
          </div>
        </div>

        <div className="reviews__thumbnails">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              className={`reviews__thumb ${i === active ? 'reviews__thumb--active' : ''}`}
              onClick={() => setActive(i)}
            >
              <div className="reviews__thumb-avatar">{r.name[0]}</div>
              <div className="reviews__thumb-info">
                <span className="reviews__thumb-name">{r.name}</span>
                <span className="reviews__thumb-service">{r.dog}</span>
              </div>
              <Stars />
            </button>
          ))}
        </div>

        <div className="reviews__aggregate">
          <div className="reviews__agg-score">5.0</div>
          <div className="reviews__agg-right">
            <Stars />
            <span>Based on verified client reviews</span>
          </div>
          <div className="reviews__agg-platforms">
            <span>Google</span>
            <span className="reviews__agg-divider">·</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
