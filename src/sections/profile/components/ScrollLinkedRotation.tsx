
import { useEffect, useRef, useState } from 'react';

import {
  SiTypescript,
  SiReact,
  SiPython,
  SiSpringboot,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPhp,
  SiDocker,
  SiAngular,
  SiMongodb,
} from 'react-icons/si';

import {
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaServer,
  FaJava,
} from 'react-icons/fa';

const skills = [
  { name: 'TypeScript', type: 'Language', icon: SiTypescript },
  { name: 'Full Stack Developer', type: 'Role', icon: FaLaptopCode },
  { name: 'React', type: 'Technology', icon: SiReact },
  { name: 'Java', type: 'Language', icon: FaJava },
  { name: 'Software Engineer', type: 'Role', icon: FaCode },
  { name: 'Python', type: 'Language', icon: SiPython },
  { name: 'Spring Boot', type: 'Technology', icon: SiSpringboot },
  { name: 'AI Developer', type: 'Role', icon: FaBrain },
  { name: 'JavaScript', type: 'Language', icon: SiJavascript },
  { name: 'Node.js', type: 'Technology', icon: SiNodedotjs },
  { name: 'Angular', type: 'Technology', icon: SiAngular },
  { name: 'PostgreSQL', type: 'Database', icon: SiPostgresql },
  { name: 'PHP', type: 'Language', icon: SiPhp },
  { name: 'Backend Developer', type: 'Role', icon: FaServer },
  { name: 'Docker', type: 'Technology', icon: SiDocker },
  { name: 'MongoDB', type: 'Database', icon: SiMongodb },
];

function ScrollLinkedRotation() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef<HTMLDivElement>(null);

  const [copies, setCopies] = useState(4);

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;

    if (!viewport || !group) return;

    const updateCopies = () => {
      const viewportWidth = viewport.clientWidth;
      const groupWidth = group.getBoundingClientRect().width;

      if (groupWidth <= 0) return;

      // Siempre mantener suficientes copias para llenar el carrusel.
      const requiredCopies =
        Math.ceil(viewportWidth / groupWidth) + 2;

      setCopies(Math.max(3, requiredCopies));
    };

    const resizeObserver = new ResizeObserver(updateCopies);

    resizeObserver.observe(viewport);
    resizeObserver.observe(group);

    updateCopies();

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    const rotation = rotationRef.current;

    if (!section || !viewport || !track || !group || !rotation) {
      return;
    }

    let previousScrollY = window.scrollY;
    let currentOffset = 0;
    let currentRotation = 0;
    let isVisible = false;

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      previousScrollY = window.scrollY;
    });

    observer.observe(section);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - previousScrollY;

      if (isVisible && difference !== 0) {
        const period = group.getBoundingClientRect().width;

        if (period > 0) {
          currentOffset += difference * 0.8;

          // Mantener el desplazamiento dentro del ciclo infinito.
          currentOffset =
            ((currentOffset % period) + period) % period;

          track.style.transform =
            `translate3d(${-currentOffset}px, 0, 0)`;
        }

        // Rotar el símbolo según la dirección del scroll.
        currentRotation += difference * 0.45;

        rotation.style.transform =
          `rotate(${currentRotation}deg)`;
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      observer.disconnect();

      window.removeEventListener('scroll', handleScroll);
    };
  }, [copies]);

  const renderSkills = (copy: number) => (
    <div
      className="scroll-rotation__group"
      key={copy}
      ref={copy === 0 ? groupRef : null}
      aria-hidden={copy !== 0}
    >
      {skills.map((skill, index) => {
        const Icon = skill.icon;

        return (
          <div
            className="scroll-rotation__item"
            key={`${skill.name}-${index}`}
          >
            <div
              ref={
                copy === 0 && index === 0
                  ? rotationRef
                  : null
              }
              className="scroll-rotation__symbol"
              aria-hidden="true"
            >
              ✳
            </div>

            <Icon
              className="scroll-rotation__logo"
              aria-hidden="true"
            />

            <div className="scroll-rotation__info">
              <span className="scroll-rotation__name">
                {skill.name}
              </span>

              <span className="scroll-rotation__type">
                {skill.type}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="scroll-rotation"
      aria-label="Lenguajes y tecnologías"
    >
      <div className="scroll-rotation__header">
       <span className="scroll-rotation__eyebrow">
  TECNOLOGÍAS Y ESPECIALIDADES
</span>

<h2>
  Construyendo con <span>tecnología.</span>
</h2>
      </div>

      <div
        ref={viewportRef}
        className="scroll-rotation__track"
      >
        <div
          ref={trackRef}
          className="scroll-rotation__items"
        >
          {Array.from({ length: copies }, (_, index) =>
            renderSkills(index)
          )}
        </div>
      </div>
    </section>
  );
}

export default ScrollLinkedRotation;
