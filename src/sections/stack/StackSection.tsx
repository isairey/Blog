
import { useState } from 'react';

import {
  Code2,
  Sparkles,
  Braces,
  Terminal,
  Cpu,
  Plus,
  ArrowDown,
} from 'lucide-react';

import './StackSection.css';

import StackCategory from './components/StackCategory';
import TechnologyGrid from './components/TechnologyGrid';
import StackFilters from './components/StackFilters';

import type { StackFilterCategory } from './components/StackFilters';

function StackSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<StackFilterCategory>('all');

  const categories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description:
        'Interfaces modernas, accesibles y experiencias de usuario.',
      category: 'frontend' as const,
    },
    {
      id: 'backend',
      title: 'Backend Development',
      description:
        'Lógica de negocio, APIs, servicios y arquitectura de aplicaciones.',
      category: 'backend' as const,
    },
    {
      id: 'databases',
      title: 'Bases de datos',
      description:
        'Diseño, modelado, consultas y administración de datos.',
      category: 'database' as const,
    },
    {
      id: 'devops',
      title: 'DevOps & Tools',
      description:
        'Herramientas para control de versiones, contenedores y desarrollo.',
      category: 'devops' as const,
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      description:
        'Tecnologías para aprendizaje automático, visión artificial y análisis inteligente.',
      category: 'ai' as const,
    },
  ];

  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter(
          (item) => item.category === selectedCategory,
        );

  return (
    <section
      id="stack"
      className="stack-section"
      aria-labelledby="stack-title"
    >
      {/* Background decorations */}
      <div className="stack-section__background" aria-hidden="true">
        <div className="stack-section__dots" />

        <span className="stack-section__shape stack-section__shape--circle" />
        <span className="stack-section__shape stack-section__shape--circle-small" />
        <span className="stack-section__shape stack-section__shape--square" />
        <span className="stack-section__shape stack-section__shape--triangle" />

        <span className="stack-section__shape stack-section__shape--star">
          ✳
        </span>

        <span className="stack-section__shape stack-section__shape--star-two">
          ✦
        </span>

        <span className="stack-section__shape stack-section__shape--plus">
          +
        </span>

        <span className="stack-section__shape stack-section__shape--cross">
          ×
        </span>

        <span className="stack-section__shape stack-section__shape--code">
          {'{ }'}
        </span>
      </div>

      <div className="stack-section__container">
        {/* Section heading */}
        <header className="stack-section__header">
          <div className="stack-section__heading">
            <div className="stack-section__eyebrow">
              <span className="stack-section__eyebrow-icon">
                <Sparkles size={14} />
              </span>

              <span>TECNOLOGÍAS Y HERRAMIENTAS</span>

              <span className="stack-section__eyebrow-line" />
            </div>

            <div className="stack-section__title-wrapper">
              <h2
                id="stack-title"
                className="stack-section__title"
              >
                Mi stack
                <span className="stack-section__title-highlight">
                  tecnológico
                </span>
                <span className="stack-section__title-period">.</span>
              </h2>

              <div className="stack-section__title-sticker">
                <Code2 size={23} />
                <span>DEV STACK</span>
              </div>
            </div>

            <p className="stack-section__description">
              Tecnologías, frameworks y herramientas que utilizo
              para diseñar, desarrollar y construir soluciones
              de software. Mi enfoque combina desarrollo
              <strong> Full Stack</strong>, arquitectura de software
              e <strong>inteligencia artificial.</strong>
            </p>
          </div>

          {/* Decorative floating card */}
          <div className="stack-section__floating-card">
            <div className="stack-section__floating-card-top">
              <span />
              <span />
              <span />
            </div>

            <div className="stack-section__floating-card-content">
              <div className="stack-section__floating-icon">
                <Terminal size={27} />
              </div>

              <span className="stack-section__floating-label">
                CURRENT MODE
              </span>

              <strong>Building stuff.</strong>

              <div className="stack-section__floating-code">
                <span>const</span> future = <span>'innovation'</span>;
              </div>
            </div>

            <span className="stack-section__floating-star">✳</span>
          </div>
        </header>

        {/* Section metrics */}
        <div className="stack-section__metrics">
          <div className="stack-section__metric">
            <span className="stack-section__metric-icon stack-section__metric-icon--green">
              <Braces size={19} />
            </span>

            <div>
              <strong>FULL STACK</strong>
              <span>Desarrollo integral</span>
            </div>
          </div>

          <div className="stack-section__metric">
            <span className="stack-section__metric-icon stack-section__metric-icon--purple">
              <Cpu size={19} />
            </span>

            <div>
              <strong>AI & ML</strong>
              <span>Inteligencia artificial</span>
            </div>
          </div>

          <div className="stack-section__metric">
            <span className="stack-section__metric-icon stack-section__metric-icon--yellow">
              <Code2 size={19} />
            </span>

            <div>
              <strong>ENGINEERING</strong>
              <span>Arquitectura y software</span>
            </div>
          </div>
        </div>

        {/* Technology filters */}
        <div className="stack-section__filter-wrapper">
          <div className="stack-section__filter-heading">
            <div>
              <span className="stack-section__section-label">
                EXPLORA MI ECOSISTEMA
              </span>

              <h3>Encuentra lo que buscas</h3>
            </div>

            <span className="stack-section__filter-decoration">
              ✦
            </span>
          </div>

          <div className="stack-section__filters">
            <StackFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
        </div>

        {/* Technology categories */}
        <div className="stack-section__categories">
          {visibleCategories.map((item, index) => (
            <div
              key={item.id}
              className="stack-section__category-item"
              style={
                {
                  '--category-index': index,
                } as React.CSSProperties
              }
            >
              <StackCategory
                id={item.id}
                title={item.title}
                description={item.description}
                category={item.category}
              >
                <TechnologyGrid category={item.category} />
              </StackCategory>
            </div>
          ))}

          {visibleCategories.length === 0 && (
            <div className="stack-section__empty">
              <Sparkles size={30} />

              <h3>No hay tecnologías disponibles</h3>

              <p>Prueba seleccionando otra categoría.</p>

              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
              >
                Ver todas las tecnologías
              </button>
            </div>
          )}
        </div>

        {/* Closing message */}
        <footer className="stack-section__footer">
          <div className="stack-section__footer-decoration">
            <Plus size={24} />
          </div>

          <div className="stack-section__footer-content">
            <span className="stack-section__section-label">
              ALWAYS LEARNING
            </span>

            <p className="stack-section__footer-text">
              Siempre aprendiendo, explorando nuevas tecnologías
              y construyendo mejores soluciones.
            </p>
          </div>

          <div className="stack-section__footer-arrow">
            <ArrowDown size={23} />
          </div>

          <span className="stack-section__footer-star">✳</span>
        </footer>
      </div>
    </section>
  );
}

export default StackSection;
