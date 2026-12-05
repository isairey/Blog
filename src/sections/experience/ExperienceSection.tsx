
import './ExperienceSection.css';

import ExperienceTimeline from './components/ExperienceTimeline';
import EducationCard from './components/EducationCard';
import AchievementCard from './components/AchievementCard';
import CertificationCard from './components/CertificationCard';

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-section__container">
        {/* Section Header */}
        <header className="experience-section__header">
          <div className="experience-section__heading">
            <span className="experience-section__eyebrow">
              Mi trayectoria profesional
            </span>

            <h2
              id="experience-title"
              className="experience-section__title"
            >
              Experiencia y formación
            </h2>

            <p className="experience-section__description">
              Un recorrido por mi experiencia en desarrollo de software,
              formación académica, competencias tecnológicas y aprendizaje
              continuo.
            </p>
          </div>
        </header>

        {/* Professional Experience */}
        <section
          className="experience-section__block"
          aria-labelledby="experience-professional-title"
        >
          <div className="experience-section__block-header">
            <h3 id="experience-professional-title">
              Experiencia profesional
            </h3>

            <p>
              Proyectos y responsabilidades dentro del entorno profesional.
            </p>
          </div>

          <ExperienceTimeline />
        </section>

        {/* Academic Education */}
        <section
          className="experience-section__block"
          aria-labelledby="experience-education-title"
        >
          <div className="experience-section__block-header">
            <h3 id="experience-education-title">
              Formación académica
            </h3>

            <p>
              Mi preparación académica y desarrollo profesional.
            </p>
          </div>

          <EducationCard />
        </section>

        {/* Achievements */}
        <section
          className="experience-section__block"
          aria-labelledby="experience-achievements-title"
        >
          <div className="experience-section__block-header">
            <h3 id="experience-achievements-title">
              Logros y reconocimientos
            </h3>

            <p>
              Competencias y experiencias que han marcado mi trayectoria.
            </p>
          </div>

          <AchievementCard />
        </section>

        {/* Certifications */}
        <section
          className="experience-section__block"
          aria-labelledby="experience-certifications-title"
        >
          <div className="experience-section__block-header">
            <h3 id="experience-certifications-title">
              Certificaciones y aprendizaje
            </h3>

            <p>
              Cursos, certificaciones y conocimientos adquiridos.
            </p>
          </div>

          <CertificationCard />
        </section>
      </div>
    </section>
  );
}

export default ExperienceSection;
