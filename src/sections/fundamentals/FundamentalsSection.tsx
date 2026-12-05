
import './FundamentalsSection.css';

import FundamentalGrid from './components/FundamentalGrid';
import SkillCategory from './components/SkillCategory';
import MethodologyCard from './components/MethodologyCard';

function FundamentalsSection() {
  return (
    <section
      id="fundamentals"
      className="fundamentals-section"
      aria-labelledby="fundamentals-title"
    >
      <div className="fundamentals-section__container">
        {/* Section heading */}
        <header className="fundamentals-section__header">
          <div className="fundamentals-section__heading">
            <span className="fundamentals-section__eyebrow">
              Conocimientos y principios
            </span>

            <h2
              id="fundamentals-title"
              className="fundamentals-section__title"
            >
              Fundamentos de ingeniería de software
            </h2>

            <p className="fundamentals-section__description">
              Más allá de los lenguajes y frameworks, considero
              fundamentales los principios que permiten construir
              software mantenible, escalable y eficiente.
              Estos son algunos de los conocimientos que aplico
              durante el desarrollo de soluciones tecnológicas.
            </p>
          </div>
        </header>

        {/* Programming fundamentals */}
        <section
          className="fundamentals-section__block"
          aria-labelledby="programming-fundamentals-title"
        >
          <div className="fundamentals-section__block-header">
            <span className="fundamentals-section__block-eyebrow">
              01 / CONCEPTOS
            </span>

            <h3
              id="programming-fundamentals-title"
              className="fundamentals-section__block-title"
            >
              Fundamentos de programación
            </h3>

            <p className="fundamentals-section__block-description">
              Conceptos esenciales para analizar problemas,
              diseñar soluciones y escribir código de calidad.
            </p>
          </div>

          <FundamentalGrid category="programming" />
        </section>

        {/* Software engineering */}
        <section
          className="fundamentals-section__block"
          aria-labelledby="software-engineering-title"
        >
          <div className="fundamentals-section__block-header">
            <span className="fundamentals-section__block-eyebrow">
              02 / INGENIERÍA
            </span>

            <h3
              id="software-engineering-title"
              className="fundamentals-section__block-title"
            >
              Ingeniería de software
            </h3>

            <p className="fundamentals-section__block-description">
              Principios y técnicas para desarrollar aplicaciones
              estructuradas, mantenibles y escalables.
            </p>
          </div>

          <FundamentalGrid category="engineering" />
        </section>

        {/* Architecture and design */}
        <section
          className="fundamentals-section__block"
          aria-labelledby="architecture-title"
        >
          <div className="fundamentals-section__block-header">
            <span className="fundamentals-section__block-eyebrow">
              03 / DISEÑO
            </span>

            <h3
              id="architecture-title"
              className="fundamentals-section__block-title"
            >
              Arquitectura y diseño
            </h3>

            <p className="fundamentals-section__block-description">
              Organización de componentes, separación de
              responsabilidades y diseño de sistemas.
            </p>
          </div>

          <FundamentalGrid category="architecture" />
        </section>

        {/* Technical skills */}
        <section
          className="fundamentals-section__block"
          aria-labelledby="technical-skills-title"
        >
          <div className="fundamentals-section__block-header">
            <span className="fundamentals-section__block-eyebrow">
              04 / HABILIDADES
            </span>

            <h3
              id="technical-skills-title"
              className="fundamentals-section__block-title"
            >
              Habilidades técnicas
            </h3>

            <p className="fundamentals-section__block-description">
              Capacidades prácticas que utilizo para resolver
              problemas y construir soluciones de software.
            </p>
          </div>

          <SkillCategory />
        </section>

        {/* Methodologies */}
        <section
          className="fundamentals-section__block"
          aria-labelledby="methodologies-title"
        >
          <div className="fundamentals-section__block-header">
            <span className="fundamentals-section__block-eyebrow">
              05 / METODOLOGÍAS
            </span>

            <h3
              id="methodologies-title"
              className="fundamentals-section__block-title"
            >
              Metodologías y buenas prácticas
            </h3>

            <p className="fundamentals-section__block-description">
              Enfoques de trabajo y principios que favorecen
              la calidad del desarrollo.
            </p>
          </div>

          <div className="fundamentals-section__methodologies">
            <MethodologyCard />
          </div>
        </section>

        {/* Closing message */}
        <footer className="fundamentals-section__footer">
          <p>
            La ingeniería de software no consiste solamente
            en escribir código, sino en comprender problemas
            y diseñar soluciones que aporten valor.
          </p>
        </footer>
      </div>
    </section>
  );
}

export default FundamentalsSection;
