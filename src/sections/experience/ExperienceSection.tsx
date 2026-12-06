
import './ExperienceSection.css';

import {
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Award,
  ArrowDown,
  Sparkles,
} from 'lucide-react';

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

          <div className="experience-section__header-top">
            <span className="experience-section__eyebrow">
              <span className="experience-section__eyebrow-dot" />
              MI RECORRIDO PROFESIONAL
            </span>

            <span className="experience-section__number">
              02 / 05
            </span>
          </div>

          <div className="experience-section__heading">

            <div className="experience-section__title-wrapper">
              <span className="experience-section__title-decoration">
                <Sparkles size={19} />
              </span>

              <h2
                id="experience-title"
                className="experience-section__title"
              >
                Experiencia
                <span> y formación.</span>
              </h2>
            </div>

            <p className="experience-section__description">
              Cada proyecto, desafío y aprendizaje ha sido parte de mi
              evolución como desarrollador. Este es el recorrido que
              ha construido mi experiencia profesional.
            </p>

          </div>

          <div className="experience-section__header-bottom">
            <span>EXPLORA MI TRAYECTORIA</span>
            <ArrowDown size={17} />
          </div>

        </header>

        {/* Professional Experience */}
        <section
          className="experience-section__block experience-section__block--professional"
          aria-labelledby="experience-professional-title"
        >
          <div className="experience-section__block-header">

            <div className="experience-section__block-icon experience-section__block-icon--green">
              <BriefcaseBusiness size={21} />
            </div>

            <div className="experience-section__block-heading">
              <span className="experience-section__block-index">
                01 — CAREER
              </span>

              <h3 id="experience-professional-title">
                Experiencia profesional
              </h3>

              <p>
                Experiencia real, responsabilidades y soluciones desarrolladas
                en entornos profesionales.
              </p>
            </div>

          </div>

          <ExperienceTimeline />
        </section>

        {/* Academic Education */}
        <section
          className="experience-section__block experience-section__block--education"
          aria-labelledby="experience-education-title"
        >
          <div className="experience-section__block-header">

            <div className="experience-section__block-icon experience-section__block-icon--purple">
              <GraduationCap size={21} />
            </div>

            <div className="experience-section__block-heading">
              <span className="experience-section__block-index">
                02 — EDUCATION
              </span>

              <h3 id="experience-education-title">
                Formación académica
              </h3>

              <p>
                Los conocimientos y fundamentos que respaldan mi preparación
                como ingeniero en sistemas.
              </p>
            </div>

          </div>

          <EducationCard />
        </section>

        {/* Achievements */}
        <section
          className="experience-section__block experience-section__block--achievements"
          aria-labelledby="experience-achievements-title"
        >
          <div className="experience-section__block-header">

            <div className="experience-section__block-icon experience-section__block-icon--yellow">
              <Trophy size={21} />
            </div>

            <div className="experience-section__block-heading">
              <span className="experience-section__block-index">
                03 — ACHIEVEMENTS
              </span>

              <h3 id="experience-achievements-title">
                Logros y reconocimientos
              </h3>

              <p>
                Competencias, desafíos tecnológicos y resultados obtenidos
                en el mundo de la robótica.
              </p>
            </div>

          </div>

          <AchievementCard />
        </section>

        {/* Certifications */}
        <section
          className="experience-section__block experience-section__block--certifications"
          aria-labelledby="experience-certifications-title"
        >
          <div className="experience-section__block-header">

            <div className="experience-section__block-icon experience-section__block-icon--pink">
              <Award size={21} />
            </div>

            <div className="experience-section__block-heading">
              <span className="experience-section__block-index">
                04 — LEARNING
              </span>

              <h3 id="experience-certifications-title">
                Certificaciones y aprendizaje
              </h3>

              <p>
                Formación complementaria, nuevas tecnologías y aprendizaje
                continuo.
              </p>
            </div>

          </div>

          <CertificationCard />
        </section>

        {/* Closing statement */}
        <div className="experience-section__closing">
          <span className="experience-section__closing-icon">
            <Sparkles size={18} />
          </span>

          <p>
            El aprendizaje nunca termina.
            <strong> Siempre hay algo nuevo por construir.</strong>
          </p>

          <span className="experience-section__closing-decoration">
            ✳
          </span>
        </div>

      </div>
    </section>
  );
}

export default ExperienceSection;

