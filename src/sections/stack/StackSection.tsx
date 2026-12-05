
import './StackSection.css';

import StackCategory from './components/StackCategory';
import TechnologyGrid from './components/TechnologyGrid';
import StackFilters from './components/StackFilters';

function StackSection() {
  return (
    <section
      id="stack"
      className="stack-section"
      aria-labelledby="stack-title"
    >
      <div className="stack-section__container">
        {/* Section heading */}
        <header className="stack-section__header">
          <div className="stack-section__heading">
            <span className="stack-section__eyebrow">
              Tecnologías y herramientas
            </span>

            <h2
              id="stack-title"
              className="stack-section__title"
            >
              Mi stack tecnológico
            </h2>

            <p className="stack-section__description">
              Tecnologías, frameworks y herramientas que utilizo
              para diseñar, desarrollar y construir soluciones
              de software. Mi enfoque combina desarrollo
              Full Stack, arquitectura de software e
              inteligencia artificial.
            </p>
          </div>
        </header>

        {/* Technology filters */}
        <div className="stack-section__filters">
          <StackFilters />
        </div>

        {/* Frontend */}
        <StackCategory
          id="frontend"
          title="Frontend Development"
          description="Interfaces modernas, accesibles y experiencias de usuario."
          category="frontend"
        >
          <TechnologyGrid category="frontend" />
        </StackCategory>

        {/* Backend */}
        <StackCategory
          id="backend"
          title="Backend Development"
          description="Lógica de negocio, APIs, servicios y arquitectura de aplicaciones."
          category="backend"
        >
          <TechnologyGrid category="backend" />
        </StackCategory>

        {/* Databases */}
        <StackCategory
          id="databases"
          title="Bases de datos"
          description="Diseño, modelado, consultas y administración de datos."
          category="database"
        >
          <TechnologyGrid category="database" />
        </StackCategory>

        {/* DevOps */}
        <StackCategory
          id="devops"
          title="DevOps & Tools"
          description="Herramientas para control de versiones, contenedores y desarrollo."
          category="devops"
        >
          <TechnologyGrid category="devops" />
        </StackCategory>

        {/* Artificial Intelligence */}
        <StackCategory
          id="artificial-intelligence"
          title="Artificial Intelligence"
          description="Tecnologías para aprendizaje automático, visión artificial y análisis inteligente."
          category="ai"
        >
          <TechnologyGrid category="ai" />
        </StackCategory>

        {/* Stack closing message */}
        <footer className="stack-section__footer">
          <p className="stack-section__footer-text">
            Siempre aprendiendo, explorando nuevas tecnologías
            y construyendo mejores soluciones.
          </p>
        </footer>
      </div>
    </section>
  );
}

export default StackSection;
