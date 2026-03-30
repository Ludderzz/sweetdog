import './About.css'

const features = [
  { icon: '🌿', label: 'Natural, Plant-Based Products' },
  { icon: '🏡', label: 'Spacious, Relaxing Salon' },
  { icon: '🌤️', label: 'Secure Garden Available' },
  { icon: '🔍', label: 'Trained to Spot Health Issues' },
  { icon: '🐕', label: 'Nervous Dog Specialists' },
  { icon: '💜', label: 'Rescue Sanctuary Partners' },
]

const team = [
  { name: 'Amy', role: 'Owner & Lead Groomer', note: '20+ years combined exp.' },
  { name: 'Danni', role: 'Senior Groomer', note: 'Specialist cuts' },
  { name: 'Lola', role: 'Groomer', note: 'Nervous dog care' },
]

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about__bg-blob"></div>

      <div className="container about__inner">
        <div className="about__visual">
          <div className="about__image-frame">
            <div className="about__image-placeholder">
              <div className="about__image-content">
                <img src="/logo.jpg" alt="Sweets Dog Grooming" className="about__logo-large" />
                <div className="about__image-caption">
                  <span className="about__image-caption-script">Est. in Ashton,</span>
                  <span>Bristol BS3 2PT</span>
                </div>
              </div>
            </div>
            <div className="about__badge-card">
              <span className="about__badge-number">20+</span>
              <span className="about__badge-text">Years of<br/>Experience</span>
            </div>
          </div>

          <div className="about__features-grid">
            {features.map((f) => (
              <div key={f.label} className="about__feature">
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about__content">
          <div className="section-label">Meet The Team</div>
          <h2 className="about__title">
            Your Dog Is Our<br />
            <em>Number One Priority</em>
          </h2>

          <p className="about__body">
            Hi, I'm <strong>Amy</strong>, the owner of Sweets Dog Grooming in Ashton, Bristol.
            Dogs have always been a part of our family — I feel so lucky to do a job which I love
            and brings happiness to owners and their beloved four-legged friends.
          </p>

          <p className="about__body">
            When in our care, your dog's well-being comes first. With over 20 years of combined
            experience across our team, we groom to an exceptionally high standard in accordance
            with what we agree on when you first arrive. I have two rescue dogs of my own —
            <strong> Buddy</strong> the Miniature Poodle and <strong>Dolly</strong> the Mini Cocker Spaniel.
          </p>

          <p className="about__body">
            We use <strong>natural, plant-based products</strong> because your tail-wagger deserves
            only the best. We've also created an inviting, calm environment with a
            <strong> secure outdoor garden</strong> when the weather permits.
          </p>

          <div className="about__team">
            {team.map((member) => (
              <div key={member.name} className="about__team-member">
                <div className="about__team-avatar">
                  <span>{member.name[0]}</span>
                </div>
                <div>
                  <div className="about__team-name">{member.name}</div>
                  <div className="about__team-role">{member.role}</div>
                  <div className="about__team-note">{member.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
