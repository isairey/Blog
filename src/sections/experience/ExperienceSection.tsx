
import './ExperienceSection.css';

import {
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Award,
  ArrowDown,
  Sparkles,
  Code2,
  Star,
  Plus,
  Terminal,
} from 'lucide-react';

import ExperienceTimeline from './components/ExperienceTimeline';
import EducationCard from './components/EducationCard';
import AchievementCard from './components/AchievementCard';
import CertificationCard from './components/CertificationCard';

const experienceBlocks = [
  {
    id: 'professional',
    number: '01',
    label: 'CAREER',
    title: 'Experiencia profesional',
    description:
      'Experiencia real, responsabilidades y soluciones desarrolladas en entornos profesionales.',
    icon: BriefcaseBusiness,
    color: 'green',
    component: <ExperienceTimeline />,
  },
  {
    id: 'education',
    number: '02',
    label: 'EDUCATION',
    title: 'Formación académica',
    description:
      'Los conocimientos y fundamentos que respaldan mi preparación como ingeniero en sistemas.',
    icon: GraduationCap,
    color: 'purple',
    component: <EducationCard />,
  },
  {
    id: 'achievements',
    number: '03',
    label: 'ACHIEVEMENTS',
    title: 'Logros y reconocimientos',
    description:
      'Competencias, desafíos tecnológicos y resultados obtenidos en el mundo de la robótica.',
    icon: Trophy,
    color: 'yellow',
    component: <AchievementCard />,
  },
  {
    id: 'certifications',
    number: '04',
    label: 'LEARNING',
    title: 'Certificaciones y aprendizaje',
    description:
      'Formación complementaria, nuevas tecnologías y aprendizaje continuo.',
    icon: Award,
    color: 'pink',
    component: <CertificationCard />,
  },
];

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      {/* Decorative background */}
      <div
        className="experience-section__background"
        aria-hidden="true"
      >
        <div className="experience-section__dots" />

        <span className="experience-section__shape experience-section__shape--circle" />
        <span className="experience-section__shape experience-section__shape--square" />
        <span className="experience-section__shape experience-section__shape--circle-two" />
        <span className="experience-section__shape experience-section__shape--triangle" />

        <span className="experience-section__shape experience-section__shape--star">
          ✳
        </span>

        <span className="experience-section__shape experience-section__shape--star-two">
          ✦
        </span>

        <span className="experience-section__shape experience-section__shape--plus">
          +
        </span>

        <span className="experience-section__shape experience-section__shape--code">
          {'{ }'}
        </span>
      </div>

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
                <span>y formación.</span>
              </h2>

              <span className="experience-section__title-star">
                ✳
              </span>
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

          {/* Decorative header card */}
          <div className="experience-section__header-card">
            <div className="experience-section__header-card-top">
              <span />
              <span />
              <span />
            </div>

            <div className="experience-section__header-card-content">
              <div className="experience-section__header-card-icon">
                <Terminal size={27} />
              </div>

              <span className="experience-section__header-card-label">
                DEVELOPER JOURNEY
              </span>

              <strong>Learn. Build. Repeat.</strong>

              <div className="experience-section__header-card-code">
                <span>const</span> growth = <span>true</span>;
              </div>
            </div>

            <span className="experience-section__header-card-star">
              ✳
            </span>
          </div>

        </header>

        {/* Journey overview */}
        <div className="experience-section__overview">

          <div className="experience-section__overview-item">
            <span className="experience-section__overview-icon experience-section__overview-icon--green">
              <BriefcaseBusiness size={20} />
            </span>

            <div>
              <strong>EXPERIENCIA</strong>
              <span>Desarrollo profesional</span>
            </div>
          </div>

          <div className="experience-section__overview-item">
            <span className="experience-section__overview-icon experience-section__overview-icon--purple">
              <GraduationCap size={20} />
            </span>

            <div>
              <strong>FORMACIÓN</strong>
              <span>Ingeniería en sistemas</span>
            </div>
          </div>

          <div className="experience-section__overview-item">
            <span className="experience-section__overview-icon experience-section__overview-icon--yellow">
              <Trophy size={20} />
            </span>

            <div>
              <strong>RECONOCIMIENTOS</strong>
              <span>Robótica y competencias</span>
            </div>
          </div>

        </div>

        {/* Experience blocks */}
        <div className="experience-section__blocks">

          {experienceBlocks.map((block, index) => {
            const Icon = block.icon;

            return (
              <section
                key={block.id}
                className={[
                  'experience-section__block',
                  `experience-section__block--${block.color}`,
                ].join(' ')}
                aria-labelledby={`experience-${block.id}-title`}
                style={
                  {
                    '--experience-index': index,
                  } as React.CSSProperties
                }
              >
                <div className="experience-section__block-decoration">
                  <span>{block.number}</span>
                  <span>✳</span>
                </div>

                <header className="experience-section__block-header">

                  <div className={`experience-section__block-icon experience-section__block-icon--${block.color}`}>
                    <Icon size={23} strokeWidth={2} />
                  </div>

                  <div className="experience-section__block-heading">
                    <span className="experience-section__block-index">
                      {block.number} — {block.label}
                    </span>

                    <h3 id={`experience-${block.id}-title`}>
                      {block.title}
                    </h3>

                    <p>{block.description}</p>
                  </div>

                  <span className="experience-section__block-arrow">
                    <Code2 size={19} />
                  </span>

                </header>

                <div className="experience-section__block-content">
                  {block.component}
                </div>

                <footer className="experience-section__block-footer">
                  <span>{block.label}</span>
                  <span className="experience-section__block-footer-line" />
                  <span>{block.number} / 04</span>
                </footer>
              </section>
            );
          })}

        </div>

        {/* Closing statement */}
        <footer className="experience-section__closing">

          <div className="experience-section__closing-icon">
            <Sparkles size={22} />
          </div>

          <div className="experience-section__closing-content">
            <span>ALWAYS MOVING FORWARD</span>

            <p>
              El aprendizaje nunca termina.
              <strong> Siempre hay algo nuevo por construir.</strong>
            </p>
          </div>

          <div className="experience-section__closing-code">
            <Plus size={26} />
          </div>

          <span className="experience-section__closing-decoration">
            ✳
          </span>

        </footer>

      </div>
    </section>
  );
}

export default ExperienceSection;


