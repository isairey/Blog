
import { useState } from 'react';
import './ProjectsSection.css';

// Componentes de proyectos
import ProjectFeatured from './components/ProjectFeatured';
import ProjectFilters from './components/ProjectFilters';
import ProjectGrid from './components/ProjectGrid';

// Herramientas interactivas
import LiveDatabase from './components/LiveDatabase/LiveDatabase';
import ApiSimulator from './components/ApiSimulator/ApiSimulator';

// Configuraciones de LabGuardian AI
import { labGuardianDatabase } from './data/labguardian.data';
import { labGuardianApi } from './data/labguardian.api';

type ProjectTool = 'database' | 'api' | 'case-study';

function ProjectsSection() {
  const [activeTool, setActiveTool] = useState<ProjectTool>('database');

  const tools = [
    {
      id: 'database' as const,
      number: '01',
      label: 'Diagrama Vivo',
      subtitle: 'DATABASE EXPLORER',
    },
    {
      id: 'api' as const,
      number: '02',
      label: 'Simulador API',
      subtitle: 'API PLAYGROUND',
    },
    {
      id: 'case-study' as const,
      number: '03',
      label: 'Caso de Estudio',
      subtitle: 'ENGINEERING CASE STUDY',
    },
  ];

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      <div className="projects-section__container">

        {/* SECTION HEADER */}

        <header className="projects-section__header">
          <div className="projects-section__heading">
            <span className="projects-section__eyebrow">
              Lo que he construido
            </span>

            <h2
              id="projects-title"
              className="projects-section__title"
            >
              Proyectos destacados
            </h2>

            <p className="projects-section__description">
              Una selección de proyectos personales y profesionales en los
              que transformo ideas en soluciones mediante ingeniería de
              software, desarrollo web e inteligencia artificial.
            </p>
          </div>
        </header>

        {/* FEATURED PROJECT */}
{/* 
        <div className="projects-section__featured">
          <ProjectFeatured />
        </div>*/}

        {/* INTERACTIVE PROJECT LAB */}

        <section
          className="projects-section__laboratory"
          aria-labelledby="projects-laboratory-title"
        >
         {/*} <header className="projects-section__laboratory-header">
            <div className="projects-section__laboratory-heading">
              <span className="projects-section__eyebrow">
                EXPLORA DESDE DENTRO
              </span>

              <h3
                id="projects-laboratory-title"
                className="projects-section__laboratory-title"
              >
                Más allá del código.
              </h3>

              <p className="projects-section__laboratory-description">
                Explora la ingeniería detrás de cada proyecto.
                Descubre su estructura de datos, prueba sus servicios
                y conoce las decisiones técnicas que dan forma a la solución.
              </p>
            </div>

           
          </header>
*/}
          {/* SINGLE INTERACTIVE CARD */}

          <article className="projects-tool-card">




            {/* CARD HEADER */}

            <header className="projects-tool-card__header">
              <div className="projects-tool-card__project">
                <div className="projects-tool-card__logo">
                  LG
                </div>

                <div>
                  <span className="projects-tool-card__eyebrow">
                    PROJECT WORKSPACE
                  </span>

                  <h3>LabGuardian AI</h3>

                  <p>
                    Plataforma inteligente para calidad y trazabilidad
                    de muestras clínicas.
                  </p>
                </div>
              </div>

              <div className="projects-tool-card__status">
                <span />
                INTERACTIVE
              </div>
            </header>








            {/* Información técnica estática del proyecto */}

{/* =========================================
    STATIC PROJECT INFORMATION
========================================= */}

<section className="projects-static-info">

  {/* PROJECT INTRO */}

  <div className="projects-static-info__hero">

    <div className="projects-static-info__hero-content">

      <div className="projects-static-info__eyebrow">
        <span className="projects-static-info__eyebrow-line" />
        PROJECT SPECIFICATIONS
        <span className="projects-static-info__eyebrow-number">001 / 008</span>
      </div>

      <h3>
        Ingeniería detrás de <span>LabGuardian AI.</span>
      </h3>

      <p>
        Plataforma inteligente para la gestión, supervisión y trazabilidad
        de muestras de laboratorio clínico. Diseñada para centralizar
        información y facilitar el seguimiento de cada proceso.
      </p>

      <div className="projects-static-info__hero-bottom">
        <span className="projects-static-info__status">
          <span className="projects-static-info__status-dot" />
          EN DESARROLLO
        </span>

        <span className="projects-static-info__category">
          HEALTHTECH <span>·</span> ARTIFICIAL INTELLIGENCE
        </span>
      </div>

    </div>

    <div className="projects-static-info__hero-art">
      <div className="projects-static-info__art-grid" />
      <div className="projects-static-info__art-circle" />
      <div className="projects-static-info__art-square" />

      <div className="projects-static-info__art-content">
        <span>LG</span>
        <strong>LAB</strong>
        <small>GUARDIAN AI</small>
      </div>

      <span className="projects-static-info__art-cross">+</span>
      <span className="projects-static-info__art-star">✳</span>
      <span className="projects-static-info__art-coordinate">17.06 / 97.68</span>
    </div>

  </div>

  {/* TECHNOLOGY STACK */}

  <div className="projects-static-info__stack">

    <div className="projects-static-info__section-heading">
      <div>
        <span>01 / TECHNOLOGY STACK</span>
        <h4>Construido con tecnología.</h4>
      </div>

      <span className="projects-static-info__section-index">STACK_001</span>
    </div>

    {/* LANGUAGES */}

    <div className="projects-static-info__technology-group">

      <div className="projects-static-info__technology-label">
        <span className="projects-static-info__label-marker projects-static-info__label-marker--green" />
        <span>LANGUAGES</span>
        <small>Lenguajes de programación</small>
      </div>

      <div className="projects-static-info__technology-grid">

        <div className="projects-static-info__technology projects-static-info__technology--typescript">
          <div className="projects-static-info__technology-symbol">TS</div>
          <div>
            <strong>TypeScript</strong>
            <span>Frontend development</span>
          </div>
          <span className="projects-static-info__technology-arrow">↗</span>
        </div>

        <div className="projects-static-info__technology projects-static-info__technology--python">
          <div className="projects-static-info__technology-symbol">Py</div>
          <div>
            <strong>Python</strong>
            <span>Backend development</span>
          </div>
          <span className="projects-static-info__technology-arrow">↗</span>
        </div>

        <div className="projects-static-info__technology projects-static-info__technology--sql">
          <div className="projects-static-info__technology-symbol">SQL</div>
          <div>
            <strong>SQL</strong>
            <span>Data management</span>
          </div>
          <span className="projects-static-info__technology-arrow">↗</span>
        </div>

      </div>

    </div>

    {/* FRAMEWORKS */}

    <div className="projects-static-info__technology-group">

      <div className="projects-static-info__technology-label">
        <span className="projects-static-info__label-marker projects-static-info__label-marker--purple" />
        <span>FRAMEWORKS & TOOLS</span>
        <small>Frameworks y tecnologías</small>
      </div>

      <div className="projects-static-info__tools">

        <span className="projects-static-info__tool projects-static-info__tool--react">
          <span>⚛</span> React
        </span>

        <span className="projects-static-info__tool projects-static-info__tool--fastapi">
          <span>ϟ</span> FastAPI
        </span>

        <span className="projects-static-info__tool projects-static-info__tool--postgres">
          <span>◈</span> PostgreSQL
        </span>

        <span className="projects-static-info__tool">
          <span>⇄</span> REST API
        </span>

        <span className="projects-static-info__tool">
          <span>✳</span> Machine Learning
        </span>

      </div>

    </div>

  </div>

  {/* TECHNICAL OVERVIEW */}

  <div className="projects-static-info__overview">

    <div className="projects-static-info__section-heading">
      <div>
        <span>02 / PROJECT OVERVIEW</span>
        <h4>Ficha técnica.</h4>
      </div>

      <span className="projects-static-info__section-index">INFO_002</span>
    </div>

    <div className="projects-static-info__metrics">

      <div className="projects-static-info__metric">
        <span className="projects-static-info__metric-number">01</span>
        <span className="projects-static-info__metric-icon">⌘</span>
        <div>
          <small>ARQUITECTURA</small>
          <strong>Full Stack</strong>
        </div>
      </div>

      <div className="projects-static-info__metric">
        <span className="projects-static-info__metric-number">02</span>
        <span className="projects-static-info__metric-icon">▤</span>
        <div>
          <small>DATABASE ENGINE</small>
          <strong>PostgreSQL</strong>
        </div>
      </div>

      <div className="projects-static-info__metric">
        <span className="projects-static-info__metric-number">03</span>
        <span className="projects-static-info__metric-icon">⇄</span>
        <div>
          <small>COMMUNICATION</small>
          <strong>REST API</strong>
        </div>
      </div>

      <div className="projects-static-info__metric">
        <span className="projects-static-info__metric-number">04</span>
        <span className="projects-static-info__metric-icon">✳</span>
        <div>
          <small>INDUSTRY</small>
          <strong>HealthTech / IA</strong>
        </div>
      </div>

    </div>

  </div>

  {/* SYSTEM ARCHITECTURE */}

  <div className="projects-static-info__architecture">

    <div className="projects-static-info__section-heading">
      <div>
        <span>03 / SYSTEM DESIGN</span>
        <h4>Arquitectura del sistema.</h4>
      </div>

      <span className="projects-static-info__section-index">FLOW_003</span>
    </div>

    <div className="projects-static-info__architecture-flow">

      <div className="projects-static-info__architecture-node projects-static-info__architecture-node--frontend">

        <div className="projects-static-info__node-top">
          <span>01</span>
          <span>CLIENT LAYER</span>
        </div>

        <div className="projects-static-info__node-icon">UI</div>

        <strong>Frontend</strong>
        <span className="projects-static-info__node-tech">React + TypeScript</span>

        <div className="projects-static-info__node-footer">
          USER INTERFACE
        </div>

      </div>

      <div className="projects-static-info__architecture-connector">
        <span>HTTP / JSON</span>
        <div />
        <span>↗</span>
      </div>

      <div className="projects-static-info__architecture-node projects-static-info__architecture-node--backend">

        <div className="projects-static-info__node-top">
          <span>02</span>
          <span>APPLICATION LAYER</span>
        </div>

        <div className="projects-static-info__node-icon">API</div>

        <strong>Backend</strong>
        <span className="projects-static-info__node-tech">Python + FastAPI</span>

        <div className="projects-static-info__node-footer">
          BUSINESS LOGIC
        </div>

      </div>

      <div className="projects-static-info__architecture-connector">
        <span>SQL</span>
        <div />
        <span>↗</span>
      </div>

      <div className="projects-static-info__architecture-node projects-static-info__architecture-node--database">

        <div className="projects-static-info__node-top">
          <span>03</span>
          <span>DATA LAYER</span>
        </div>

        <div className="projects-static-info__node-icon">DB</div>

        <strong>Database</strong>
        <span className="projects-static-info__node-tech">PostgreSQL</span>

        <div className="projects-static-info__node-footer">
          DATA PERSISTENCE
        </div>

      </div>

    </div>

    <div className="projects-static-info__architecture-caption">
      <span className="projects-static-info__caption-dot" />
      <span>REPRESENTACIÓN LÓGICA DE LA ARQUITECTURA</span>
      <span>FRONTEND → BACKEND → DATABASE</span>
    </div>

  </div>

  {/* PROJECT NOTE */}

  <div className="projects-static-info__note">
    <span className="projects-static-info__note-icon">i</span>

    <p>
      <strong>Alcance tecnológico:</strong> Machine Learning representa
      una línea de evolución del proyecto. No se presenta como una
      funcionalidad clínica implementada ni validada.
    </p>

    <span className="projects-static-info__note-decoration">+</span>
  </div>

</section>











            {/* TOOL NAVIGATION */}

            

            <nav
              className="projects-tool-card__navigation"
              aria-label="Herramientas del proyecto"
              role="tablist"
            >
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  id={`project-tab-${tool.id}`}
                  aria-selected={activeTool === tool.id}
                  aria-controls="project-tool-panel"
                  className={`projects-tool-card__tab ${
                    activeTool === tool.id
                      ? 'projects-tool-card__tab--active'
                      : ''
                  }`}
                  onClick={() => setActiveTool(tool.id)}
                >
                  <span className="projects-tool-card__tab-number">
                    {tool.number}
                  </span>

                  <span className="projects-tool-card__tab-content">
                    <small>{tool.subtitle}</small>
                    <strong>{tool.label}</strong>
                  </span>

                  <span className="projects-tool-card__tab-arrow">
                    ↗
                  </span>
                </button>
              ))}
            </nav>

            {/* ACTIVE TOOL INFORMATION */}

            <div
              id="project-tool-panel"
              className="projects-tool-card__panel"
              role="tabpanel"
              aria-labelledby={`project-tab-${activeTool}`}
              key={activeTool}
            >
              {/* TOOL 01 - DATABASE */}

              {activeTool === 'database' && (
                <div className="projects-tool-card__view">
                  <div className="projects-tool-card__view-header">
                    <div>
                      <span className="projects-tool-card__view-eyebrow">
                        01 / DATABASE EXPLORER
                      </span>

                      <h4>Diagrama Vivo de Base de Datos</h4>

                      <p>
                        Explora la estructura de PostgreSQL, consulta
                        las tablas, revisa sus columnas y descubre
                        cómo se relacionan los datos.
                      </p>
                    </div>

                    <span className="projects-tool-card__view-icon">
                      DB
                    </span>
                  </div>

                  <LiveDatabase config={labGuardianDatabase} />
                </div>
              )}

              {/* TOOL 02 - API */}

              {activeTool === 'api' && (
                <div className="projects-tool-card__view">
                  <div className="projects-tool-card__view-header">
                    <div>
                      <span className="projects-tool-card__view-eyebrow">
                        02 / API PLAYGROUND
                      </span>

                      <h4>Simulador de API REST</h4>

                      <p>
                        Ejecuta solicitudes simuladas, explora los
                        endpoints y revisa los parámetros, headers,
                        cuerpos JSON y respuestas HTTP.
                      </p>
                    </div>

                    <span className="projects-tool-card__view-icon projects-tool-card__view-icon--purple">
                      API
                    </span>
                  </div>

                  <ApiSimulator config={labGuardianApi} />
                </div>
              )}

              {/* TOOL 03 - CASE STUDY */}

              {activeTool === 'case-study' && (
                <div className="projects-tool-card__view">
                  <div className="projects-tool-card__view-header">
                    <div>
                      <span className="projects-tool-card__view-eyebrow">
                        03 / ENGINEERING CASE STUDY
                      </span>

                      <h4>Ingeniería detrás de LabGuardian AI</h4>

                      <p>
                        Análisis del problema, investigación tecnológica,
                        arquitectura, diseño de datos, implementación
                        y evolución del proyecto.
                      </p>
                    </div>

                    <span className="projects-tool-card__view-icon projects-tool-card__view-icon--yellow">
                      CS
                    </span>
                  </div>

                  <div className="projects-case-study">

                    {/* INTRO */}

                    <div className="projects-case-study__intro">
                      <div className="projects-case-study__intro-content">
                        <span className="projects-case-study__tag">
                          SOFTWARE ENGINEERING
                        </span>

                        <h5>
                          De la supervisión manual a la trazabilidad inteligente.
                        </h5>

                        <p>
                          LabGuardian AI es una plataforma tecnológica
                          orientada al monitoreo de muestras clínicas,
                          el seguimiento de sus eventos y la identificación
                          de condiciones que pueden comprometer su calidad
                          durante el procesamiento y almacenamiento.
                        </p>
                      </div>

                      <div className="projects-case-study__intro-mark">
                        <span>LG</span>
                        <small>AI SYSTEM</small>
                      </div>
                    </div>

                    {/* METADATA */}

                    <div className="projects-case-study__metadata">
                      <div>
                        <span>TIPO DE PROYECTO</span>
                        <strong>HealthTech / AI</strong>
                      </div>

                      <div>
                        <span>ARQUITECTURA</span>
                        <strong>Full Stack</strong>
                      </div>

                      <div>
                        <span>BACKEND</span>
                        <strong>Python / FastAPI</strong>
                      </div>

                      <div>
                        <span>BASE DE DATOS</span>
                        <strong>PostgreSQL</strong>
                      </div>
                    </div>

                    {/* 01 - PROBLEM */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>01</span>
                        <div>
                          <span>PROBLEM DEFINITION</span>
                          <h5>El problema</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          En los entornos de laboratorio clínico, la
                          integridad de una muestra puede verse afectada
                          por diferentes factores: condiciones de
                          almacenamiento, tiempos de procesamiento,
                          manipulación y funcionamiento de los equipos.
                        </p>

                        <p>
                          Cuando el seguimiento depende de registros
                          dispersos o controles manuales, resulta más
                          complicado reconstruir el historial de una
                          muestra, detectar incidencias y mantener una
                          supervisión centralizada.
                        </p>

                        <div className="projects-case-study__highlight">
                          <strong>Problema central</strong>
                          <p>
                            La falta de trazabilidad centralizada dificulta
                            conocer el historial de una muestra y detectar
                            oportunamente condiciones que podrían afectar
                            su calidad.
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* 02 - OBJECTIVES */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>02</span>
                        <div>
                          <span>PROJECT OBJECTIVES</span>
                          <h5>Objetivos de la solución</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__objectives">
                        <div>
                          <span className="projects-case-study__objective-icon">
                            01
                          </span>
                          <strong>Centralizar información</strong>
                          <p>
                            Organizar muestras, usuarios, equipos y
                            eventos dentro de una plataforma estructurada.
                          </p>
                        </div>

                        <div>
                          <span className="projects-case-study__objective-icon">
                            02
                          </span>
                          <strong>Garantizar trazabilidad</strong>
                          <p>
                            Mantener un historial de eventos asociado
                            a cada muestra.
                          </p>
                        </div>

                        <div>
                          <span className="projects-case-study__objective-icon">
                            03
                          </span>
                          <strong>Identificar riesgos</strong>
                          <p>
                            Sentar las bases para detectar condiciones
                            que puedan representar riesgos para la calidad.
                          </p>
                        </div>

                        <div>
                          <span className="projects-case-study__objective-icon">
                            04
                          </span>
                          <strong>Apoyar decisiones</strong>
                          <p>
                            Proporcionar información organizada para
                            facilitar la supervisión y el análisis.
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* 03 - RESEARCH */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>03</span>
                        <div>
                          <span>TECHNICAL RESEARCH</span>
                          <h5>Investigación y decisiones técnicas</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          La selección tecnológica considera la necesidad
                          de separar la interfaz, la lógica de negocio y
                          la persistencia de información. Esta separación
                          permite mantener responsabilidades claras y
                          facilita la evolución independiente de cada capa.
                        </p>

                        <div className="projects-case-study__decision-list">
                          <div>
                            <strong>React + TypeScript</strong>
                            <p>
                              Para construir una interfaz modular y mantener
                              mayor control sobre los tipos de datos.
                            </p>
                          </div>

                          <div>
                            <strong>Python + FastAPI</strong>
                            <p>
                              Para desarrollar servicios REST y facilitar
                              futuras integraciones de procesamiento inteligente.
                            </p>
                          </div>

                          <div>
                            <strong>PostgreSQL</strong>
                            <p>
                              Para almacenar información estructurada y
                              relacionar muestras, equipos, usuarios y eventos.
                            </p>
                          </div>

                          <div>
                            <strong>Machine Learning</strong>
                            <p>
                              Como línea de evolución para identificar
                              patrones y posibles riesgos.
                            </p>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* 04 - ARCHITECTURE */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>04</span>
                        <div>
                          <span>SYSTEM ARCHITECTURE</span>
                          <h5>Arquitectura del sistema</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          La solución contempla una arquitectura por capas
                          en la que el frontend consume servicios REST
                          expuestos por el backend. Este último concentra
                          las reglas de negocio y gestiona la comunicación
                          con PostgreSQL.
                        </p>

                        <div className="projects-case-study__architecture">
                          <div className="projects-case-study__architecture-node projects-case-study__architecture-node--frontend">
                            <span>01 / PRESENTATION</span>
                            <strong>Frontend</strong>
                            <small>React · TypeScript</small>
                          </div>

                          <div className="projects-case-study__architecture-connector">
                            <span>HTTP / JSON</span>
                            <span>↓</span>
                          </div>

                          <div className="projects-case-study__architecture-node projects-case-study__architecture-node--backend">
                            <span>02 / APPLICATION</span>
                            <strong>Backend API</strong>
                            <small>Python · FastAPI</small>
                          </div>

                          <div className="projects-case-study__architecture-connector">
                            <span>SQL / ORM</span>
                            <span>↓</span>
                          </div>

                          <div className="projects-case-study__architecture-node projects-case-study__architecture-node--database">
                            <span>03 / PERSISTENCE</span>
                            <strong>Database</strong>
                            <small>PostgreSQL</small>
                          </div>
                        </div>

                        <p className="projects-case-study__architecture-note">
                          Arquitectura lógica de referencia; no representa
                          necesariamente un despliegue de producción.
                        </p>
                      </div>
                    </section>

                    {/* 05 - DATA MODEL */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>05</span>
                        <div>
                          <span>DATA ENGINEERING</span>
                          <h5>Diseño y organización de datos</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          El modelo de información contempla entidades
                          que permiten organizar los principales elementos
                          del laboratorio y mantener relaciones entre ellos.
                        </p>

                        <div className="projects-case-study__data-grid">
                          <div>
                            <strong>samples</strong>
                            <span>Muestras clínicas</span>
                          </div>

                          <div>
                            <strong>sample_events</strong>
                            <span>Historial de eventos</span>
                          </div>

                          <div>
                            <strong>equipment</strong>
                            <span>Equipos de laboratorio</span>
                          </div>

                          <div>
                            <strong>alerts</strong>
                            <span>Alertas e incidencias</span>
                          </div>

                          <div>
                            <strong>users</strong>
                            <span>Usuarios del sistema</span>
                          </div>
                        </div>

                        <p>
                          La separación de estas entidades facilita la
                          organización de la información y permite
                          relacionar los eventos y alertas con las
                          muestras correspondientes.
                        </p>
                      </div>
                    </section>

                    {/* 06 - IMPLEMENTATION */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>06</span>
                        <div>
                          <span>IMPLEMENTATION</span>
                          <h5>Implementación</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          El desarrollo se organiza alrededor de los
                          módulos principales del dominio, procurando
                          que cada uno tenga responsabilidades específicas.
                        </p>

                        <div className="projects-case-study__implementation">
                          <div>
                            <span>01</span>
                            <div>
                              <strong>Gestión de muestras</strong>
                              <p>
                                Organización de la información y seguimiento
                                de muestras clínicas.
                              </p>
                            </div>
                          </div>

                          <div>
                            <span>02</span>
                            <div>
                              <strong>Registro de eventos</strong>
                              <p>
                                Asociación de eventos con el historial
                                de cada muestra.
                              </p>
                            </div>
                          </div>

                          <div>
                            <span>03</span>
                            <div>
                              <strong>Administración de equipos</strong>
                              <p>
                                Estructuración de la información de
                                los equipos de laboratorio.
                              </p>
                            </div>
                          </div>

                          <div>
                            <span>04</span>
                            <div>
                              <strong>Gestión de alertas</strong>
                              <p>
                                Organización de incidencias y estados
                                de atención.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* 07 - VALIDATION */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>07</span>
                        <div>
                          <span>TESTING AND VALIDATION</span>
                          <h5>Pruebas y validación</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <p>
                          El entorno de demostración contempla registros
                          de prueba para las entidades principales,
                          permitiendo revisar la organización y las
                          relaciones del modelo de datos.
                        </p>

                        <div className="projects-case-study__metrics">
                          <div>
                            <strong>3</strong>
                            <span>Usuarios de prueba</span>
                          </div>

                          <div>
                            <strong>5</strong>
                            <span>Equipos de prueba</span>
                          </div>

                          <div>
                            <strong>5</strong>
                            <span>Muestras de prueba</span>
                          </div>

                          <div>
                            <strong>5</strong>
                            <span>Eventos de prueba</span>
                          </div>

                          <div>
                            <strong>3</strong>
                            <span>Alertas de prueba</span>
                          </div>
                        </div>

                        <p className="projects-case-study__disclaimer">
                          Son datos de demostración utilizados para
                          representar el modelo. No constituyen resultados
                          de validación clínica ni métricas de rendimiento.
                        </p>
                      </div>
                    </section>

                    {/* 08 - RESULTS */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>08</span>
                        <div>
                          <span>RESULTS AND LIMITATIONS</span>
                          <h5>Resultados y limitaciones</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__content">
                        <div className="projects-case-study__results-grid">
                          <div>
                            <span className="projects-case-study__result-label">
                              APORTACIÓN DEL DISEÑO
                            </span>
                            <strong>Información estructurada</strong>
                            <p>
                              Organización centralizada de las entidades
                              principales del dominio.
                            </p>
                          </div>

                          <div>
                            <span className="projects-case-study__result-label">
                              APORTACIÓN TÉCNICA
                            </span>
                            <strong>Separación de responsabilidades</strong>
                            <p>
                              Arquitectura que distingue presentación,
                              lógica de negocio y persistencia.
                            </p>
                          </div>
                        </div>

                        <div className="projects-case-study__highlight projects-case-study__highlight--warning">
                          <strong>Limitaciones actuales</strong>
                          <p>
                            La demostración no sustituye un sistema clínico
                            certificado. La detección automatizada de
                            riesgos, la validación con datos reales y la
                            evaluación clínica requieren desarrollo y
                            pruebas adicionales.
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* 09 - ROADMAP */}

                    <section className="projects-case-study__section">
                      <div className="projects-case-study__section-heading">
                        <span>09</span>
                        <div>
                          <span>FUTURE DEVELOPMENT</span>
                          <h5>Próximas etapas</h5>
                        </div>
                      </div>

                      <div className="projects-case-study__roadmap">
                        <div>
                          <span>01</span>
                          <div>
                            <strong>Integración de modelos ML</strong>
                            <p>
                              Evaluar modelos para identificar patrones
                              y apoyar la detección de posibles anomalías.
                            </p>
                          </div>
                          <small>PLANEADO</small>
                        </div>

                        <div>
                          <span>02</span>
                          <div>
                            <strong>Monitoreo de condiciones</strong>
                            <p>
                              Explorar la integración de sensores y
                              fuentes de datos de equipos.
                            </p>
                          </div>
                          <small>PLANEADO</small>
                        </div>

                        <div>
                          <span>03</span>
                          <div>
                            <strong>Panel de analítica</strong>
                            <p>
                              Incorporar indicadores y visualizaciones
                              para apoyar la supervisión.
                            </p>
                          </div>
                          <small>PLANEADO</small>
                        </div>

                        <div>
                          <span>04</span>
                          <div>
                            <strong>Validación en escenarios reales</strong>
                            <p>
                              Evaluar la solución con procesos y datos
                              autorizados de un laboratorio.
                            </p>
                          </div>
                          <small>PLANEADO</small>
                        </div>
                      </div>
                    </section>

                    {/* FOOTER */}

                    <footer className="projects-case-study__footer">
                      <div>
                        <span>LABGUARDIAN AI</span>
                        <strong>
                          Ingeniería de software aplicada al entorno clínico.
                        </strong>
                      </div>

                      <span className="projects-case-study__footer-mark">
                        END OF CASE STUDY /
                      </span>
                    </footer>

                  </div>
                </div>
              )}
            </div>

            {/* CARD FOOTER */}

            <footer className="projects-tool-card__footer">
              <span>
                <span className="projects-tool-card__footer-dot" />
                LABGUARDIAN AI / PROJECT WORKSPACE
              </span>

              <span>
                {tools.find((tool) => tool.id === activeTool)?.number}
                {' / 03'}
              </span>
            </footer>

          </article>
        </section>

        {/* PROJECT CATALOG */}

        <div className="projects-section__catalog">
          <div className="projects-section__catalog-header">
            <div>
              <h3 className="projects-section__subtitle">
                Explora mis proyectos
              </h3>

              <p className="projects-section__supporting-text">
                Aplicaciones, herramientas y experimentos tecnológicos.
              </p>
            </div>
          </div>

          <ProjectFilters />

          <ProjectGrid />
        </div>

      </div>
    </section>
  );
}

export default ProjectsSection;
