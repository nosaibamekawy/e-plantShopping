import React from 'react';

function AboutUs({ onNavigate }) {
  return (
    <div className="about-page">
      {/* Navbar */}
      <nav className="navbar">
        <span className="navbar-brand" onClick={() => onNavigate('home')}>
          Paradise Nursery
        </span>
        <ul className="navbar-links">
          <li><button onClick={() => onNavigate('home')}>Home</button></li>
          <li><button onClick={() => onNavigate('products')}>Plants</button></li>
          <li><button onClick={() => onNavigate('about')}>About</button></li>
          <li><button onClick={() => onNavigate('cart')}>🛒 Cart</button></li>
        </ul>
      </nav>

      {/* Hero */}
      <div className="about-hero">
        <h1>Our Story</h1>
        <p>Where every leaf tells a story of care, passion, and nature's beauty.</p>
      </div>

      {/* Content */}
      <div className="about-content">
        <div className="about-section">
          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              Paradise Nursery was founded in 2012 by a pair of botanists with a single
              greenhouse and an unstoppable love for plants. What started as a weekend passion
              project quickly grew into one of the most beloved plant boutiques in the region.
            </p>
            <p>
              Today, we curate a hand-picked collection of houseplants sourced from
              sustainable nurseries around the world, making it easy to bring nature
              indoors — wherever you call home.
            </p>
          </div>
          <div className="about-visual">🌿</div>
        </div>

        <div className="about-section">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              We believe every space deserves a touch of green. Our mission is to connect
              people with plants that match their lifestyle — whether you're an experienced
              plant parent or just getting your first succulent.
            </p>
            <p>
              Every plant we sell comes with care guides written by our in-house botanists,
              so you'll always know exactly how to help your new green family member thrive.
            </p>
          </div>
          <div className="about-visual">🌱</div>
        </div>

        {/* Values */}
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2rem',
            color: 'var(--green-deep)',
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >
          What We Stand For
        </h2>
        <div className="about-values">
          <div className="value-card">
            <div className="icon">♻️</div>
            <h3>Sustainability</h3>
            <p>
              We partner only with nurseries that practice ethical, eco-friendly
              growing methods — because the planet matters.
            </p>
          </div>
          <div className="value-card">
            <div className="icon">💚</div>
            <h3>Community</h3>
            <p>
              From our blog to our workshops, we cultivate a community of plant
              lovers who share tips, stories, and cuttings.
            </p>
          </div>
          <div className="value-card">
            <div className="icon">🔬</div>
            <h3>Expertise</h3>
            <p>
              Our team includes certified botanists who personally select and
              care for every species we carry.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button className="btn-primary" onClick={() => onNavigate('products')}>
            <span>Shop Our Plants</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
