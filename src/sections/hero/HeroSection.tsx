
import './HeroSection.css';

import HeroAvailability from './components/HeroAvailability';
import HeroContent from './components/HeroContent';
import HeroActions from './components/HeroActions';
import HeroSocials from './components/HeroSocials';
import HeroVisual from './components/HeroVisual';

function HeroSection() {
  return (
    <section
      id="home"
      className="devblog-hero"
      aria-labelledby="hero-title"
    >
      <div className="devblog-hero__container">
        <div className="devblog-hero__content">
          <HeroAvailability />

          <HeroContent />

          <HeroActions />

          <HeroSocials />
        </div>

        <div className="devblog-hero__visual">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
