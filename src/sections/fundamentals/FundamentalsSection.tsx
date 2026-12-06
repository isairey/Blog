
import type { CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Code2,
  Compass,
  Layers3,
  Lightbulb,
  Puzzle,
  Sparkles,
  Target,
} from 'lucide-react';

import './FundamentalsSection.css';

import FundamentalGrid from './components/FundamentalGrid';
import SkillCategory from './components/SkillCategory';
import MethodologyCard from './components/MethodologyCard';

const fundamentalsBlocks = [
  {
    id: 'programming',
    number: '01',
    eyebrow: 'CONCEPTOS',
    title: 'Fundamentos de programación',
    description:
      'Conceptos esenciales para analizar problemas, diseñar soluciones y escribir código de calidad.',
    icon: Code2,
    color: 'green',
    symbol: '{ }',
    component: <FundamentalGrid category="programming" />,
  },
  {
    id: 'engineering',
    number: '02',
    eyebrow: 'INGENIERÍA',
    title: 'Ingeniería de software',
    description:
      'Principios y técnicas para desarrollar aplicaciones estructuradas, mantenibles y escalables.',
    icon: Puzzle,
    color: 'purple',
    symbol: '</>',
    component: <FundamentalGrid category="engineering" />,
  },
  {
    id: 'architecture',
    number: '03',
    eyebrow: 'DISEÑO',
    title: 'Arquitectura y diseño',
    description:
      'Organización de componentes, separación de responsabilidades y diseño de sistemas.',
    icon: Layers3,
    color: 'cyan',
    symbol: '⌘',
    component: <FundamentalGrid category="architecture" />,
  },
  {
    id: 'skills',
    number: '04',
    eyebrow: 'HABILIDADES',
    title: 'Habilidades técnicas',
    description:
      'Capacidades prácticas que utilizo para resolver problemas y construir soluciones de software.',
    icon: Brain,
    color: 'yellow',
    symbol: '✳',
    component: <SkillCategory />,
  },
  {
    id: 'methodologies',
    number: '05',
    eyebrow: 'METODOLOGÍAS',
    title: 'Metodologías y buenas prácticas',
    description:
      'Enfoques de trabajo y principios que favorecen la calidad del desarrollo.',
    icon: Compass,
    color: 'pink',
    symbol: '↗',
    component: (
      <div className="fundamentals-section__methodologies">
        <MethodologyCard />
      </div>
    ),
  },
];

const overviewItems = [
  {
    number: '01',
    label: 'Pensamiento lógico',
    description: 'Analizar y resolver problemas.',
    icon: Lightbulb,
    color: 'green',
  },
  {
    number: '02',
    label: 'Diseño de sistemas',
    description: 'Estructurar soluciones mantenibles.',
    icon: Layers3,
    color: 'purple',
  },
  {
    number: '03',
    label: 'Mejora continua',
    description: 'Aprender, medir y evolucionar.',
    icon: Target,
    color: 'yellow',
  },
];

function FundamentalsSection() {
  return (
    <section
      id="fundamentals"
      className="fundamentals-section"
      aria-labelledby="fundamentals-title"
    >
      {/* Decorative background */}
      <div
        className="fundamentals-section__background"
        aria-hidden="true"
      >
        <span className="fundamentals-section__shape fundamentals-section__shape--circle" />
        <span className="fundamentals-section__shape fundamentals-section__shape--square" />
        <span className="fundamentals-section__shape fundamentals-section__shape--triangle" />
        <span className="fundamentals-section__shape fundamentals-section__shape--star">
          ✳
        </span>
        <span className="fundamentals-section__shape fundamentals-section__shape--plus">
          +
        </span>
        <span className="fundamentals-section__shape fundamentals-section__shape--code">
          {'</>'}
        </span>
      </div>

      <div className="fundamentals-section__container">
        {/* Header */}
        <header className="fundamentals-section__header">
          <div className="fundamentals-section__heading">
            <div className="fundamentals-section__eyebrow">
              <span className="fundamentals-section__eyebrow-dot" />
              CONOCIMIENTOS Y PRINCIPIOS
            </div>

            <div className="fundamentals-section__title-row">
              <h2
                id="fundamentals-title"
                className="fundamentals-section__title"
              >
                Los fundamentos
                <span> detrás del código.</span>
              </h2>

              <span
                className="fundamentals-section__title-decoration"
                aria-hidden="true"
              >
                ✳
              </span>
            </div>

            <p className="fundamentals-section__description">
              Más allá de los lenguajes y frameworks, la ingeniería
              de software requiere criterio, pensamiento lógico y
              principios sólidos. Estas son las bases que utilizo
              para construir soluciones tecnológicas mantenibles,
              escalables y eficientes.
            </p>

            <a
              className="fundamentals-section__scroll-link"
              href="#fundamentals-programming"
            >
              EXPLORAR CONOCIMIENTOS
              <ArrowDown size={15} strokeWidth={2.5} />
            </a>
          </div>

          <div className="fundamentals-section__header-art">
            <div className="fundamentals-section__art-card">
              <div className="fundamentals-section__art-top">
                <span>THINK. DESIGN. BUILD.</span>
                <Sparkles size={19} />
              </div>

              <div className="fundamentals-section__art-symbol">
                <span>{'{ '}</span>
                <span>f(x)</span>
                <span>{' }'}</span>
              </div>

              <div className="fundamentals-section__art-bottom">
                <span>SOFTWARE ENGINEERING</span>
                <span>EST. 2025</span>
              </div>
            </div>

            <span className="fundamentals-section__art-star">✳</span>
            <span className="fundamentals-section__art-plus">+</span>
            <span className="fundamentals-section__art-caption">
              BUILD WITH PURPOSE
            </span>
          </div>
        </header>

        {/* Overview */}
        <div className="fundamentals-section__overview">
          {overviewItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={`fundamentals-section__overview-card fundamentals-section__overview-card--${item.color}`}
                key={item.number}
              >
                <div className="fundamentals-section__overview-top">
                  <span>{item.number} / PRINCIPIO</span>
                  <Icon size={21} strokeWidth={2.2} />
                </div>

                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        {/* Fundamentals blocks */}
        <div className="fundamentals-section__content">
          <div className="fundamentals-section__content-heading">
            <div>
              <span className="fundamentals-section__content-eyebrow">
                MI BASE TÉCNICA
              </span>
              <h3>Conocimientos que construyen soluciones.</h3>
            </div>

            <span className="fundamentals-section__content-count">
              05 CATEGORÍAS
            </span>
          </div>

          {fundamentalsBlocks.map((block) => {
            const Icon = block.icon;

            return (
              <section
                key={block.id}
                id={
                  block.id === 'programming'
                    ? 'fundamentals-programming'
                    : `fundamentals-${block.id}`
                }
                className={`fundamentals-section__block fundamentals-section__block--${block.color}`}
                aria-labelledby={`fundamentals-${block.id}-title`}
                style={
                  {
                    '--fundamentals-index': `"${block.number}"`,
                  } as CSSProperties
                }
              >
                <div className="fundamentals-section__block-header">
                  <div className="fundamentals-section__block-icon">
                    <Icon size={25} strokeWidth={2.1} />
                  </div>

                  <div className="fundamentals-section__block-heading">
                    <span className="fundamentals-section__block-eyebrow">
                      {block.number} / {block.eyebrow}
                    </span>

                    <h3
                      id={`fundamentals-${block.id}-title`}
                      className="fundamentals-section__block-title"
                    >
                      {block.title}
                    </h3>

                    <p className="fundamentals-section__block-description">
                      {block.description}
                    </p>
                  </div>

                  <div
                    className="fundamentals-section__block-symbol"
                    aria-hidden="true"
                  >
                    {block.symbol}
                  </div>
                </div>

                <div className="fundamentals-section__block-content">
                  {block.component}
                </div>

                <div className="fundamentals-section__block-footer">
                  <span>FUNDAMENTOS DE DESARROLLO</span>
                  <span className="fundamentals-section__block-footer-link">
                    EXPLORAR <ArrowUpRight size={14} />
                  </span>
                </div>
              </section>
            );
          })}
        </div>

        {/* Closing */}
        <footer className="fundamentals-section__footer">
          <div className="fundamentals-section__footer-decoration">
            <Sparkles size={28} />
          </div>

          <div className="fundamentals-section__footer-content">
            <span>UNA FILOSOFÍA DE DESARROLLO</span>
            <p>
              La ingeniería de software no consiste solamente en
              escribir código, sino en comprender problemas y diseñar
              soluciones que realmente aporten valor.
            </p>
          </div>

          <span className="fundamentals-section__footer-symbol">
            {'</>'}
          </span>
        </footer>
      </div>
    </section>
  );
}

export default FundamentalsSection;
