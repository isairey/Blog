
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';

import {
  Code2,
  Sparkles,
  Terminal,
  Cpu,
  ArrowUpRight,
  Zap,
  CircleHelp,
  Command,
  X,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Database,
  Layers3,

  FileText,
  CheckCircle2,
  AlertCircle,
  Copy,
} from 'lucide-react';



interface HeroTechnology {
  name: string;
  icon: typeof Code2;
}

interface HeroStat {
  value: string;
  label: string;
}

interface HeroVisualProps {
  image?: string;
  name?: string;
  role?: string;
  technologies?: HeroTechnology[];
  showFloatingCards?: boolean;
  className?: string;
}

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
  status: 'success' | 'error';
}

const DEFAULT_TECHNOLOGIES: HeroTechnology[] = [
  { name: 'React', icon: Code2 },
  { name: 'Spring Boot', icon: Terminal },
  { name: 'Artificial Intelligence', icon: Cpu },
];

const DEFAULT_STATS: HeroStat[] = [
  { value: 'ERP', label: 'En producción' },
  { value: 'Java 17', label: 'Backend' },
  { value: 'PostgreSQL', label: 'Base de datos' },
  { value: '3FN', label: 'Modelado SQL' },
];

const COMMANDS = [
  'help',
  'about',
  'whoami',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
  'github',
  'social',
  'neofetch',
  'date',
  'echo',
  'clear',
];

const COMMAND_HELP = [
  'AVAILABLE COMMANDS',
  '────────────────────────────────',
  '',
  'about       → Mi perfil profesional',
  'whoami      → Identidad del desarrollador',
  'skills      → Tecnologías y especialidades',
  'experience  → Experiencia profesional',
  'projects    → Proyectos destacados',
  'education   → Formación académica',
  'contact     → Información de contacto',
  'github      → Abrir mi GitHub',
  'social      → Redes sociales',
  'neofetch    → Información del desarrollador',
  'date        → Fecha actual',
  'echo [text] → Imprimir texto',
  'clear       → Limpiar terminal',
  'help        → Mostrar comandos',
  '',
  'TIP: Usa ↑ y ↓ para navegar por el historial.',
];

const COMMAND_RESPONSES: Record<string, string[]> = {
  about: [
    'PERFIL PROFESIONAL',
    '────────────────────────────────',
    'Soy Isaí Reyes, desarrollador Full Stack.',
    '',
    'Me especializo en diseñar y construir',
    'soluciones digitales, APIs y sistemas.',
    '',
    'Mi enfoque combina arquitectura backend,',
    'bases de datos y desarrollo frontend.',
  ],

  whoami: [
    'USER: isairey',
    'ROLE: Full Stack Developer',
    'LOCATION: México',
    'SPECIALTY: Software Engineering',
    'STATUS: Building digital solutions',
  ],

  skills: [
    'TECHNOLOGY STACK',
    '────────────────────────────────',
    '',
    'FRONTEND',
    'React · TypeScript · JavaScript',
    'HTML · CSS · Responsive Design',
    '',
    'BACKEND',
    'Java 17 · Spring Boot · Node.js',
    'Python · FastAPI · REST APIs',
    '',
    'DATABASE',
    'PostgreSQL · MySQL · MongoDB',
    '',
    'TOOLS & SPECIALTIES',
    'Docker · Git · Linux',
    'Machine Learning · Computer Vision',
  ],

  experience: [
    'PROFESSIONAL EXPERIENCE',
    '────────────────────────────────',
    '',
    'STUDIO MANTIS',
    'Backend Developer · Lead Engineer',
    'Aug 2025 — Dec 2025',
    '',
    'ERP EN PRODUCCIÓN',
    '',
    '• Arquitectura y desarrollo backend.',
    '• Java 17 + Spring Boot.',
    '• PostgreSQL con modelo relacional 3FN.',
    '• Docker y paridad entre entornos.',
    '• Servicios REST modulares.',
    '',
    'RESULTADO:',
    '100% de procesos manuales reemplazados.',
  ],

  projects: [
    'FEATURED PROJECTS',
    '────────────────────────────────',
    '',
    '[01] LabGuardian AI',
    'Sistema inteligente de calidad y trazabilidad',
    'de muestras clínicas.',
    'React · Python · FastAPI · ML',
    '',
    '[02] BusTicketSystem',
    'Sistema de gestión y venta de boletos.',
    'Spring Boot · Flutter · Firebase',
    '',
    '[03] ComunitOS',
    'Plataforma de gestión comunitaria.',
    '',
    'GitHub: github.com/isairey',
  ],

  education: [
    'ACADEMIC BACKGROUND',
    '────────────────────────────────',
    '',
    'Ingeniería en Sistemas Computacionales',
    'Especialidad en Desarrollo de Software',
    '',
    '2021 — 2025',
    'México',
    '',
    'Estatus: Titulado / Egresado',
  ],

  contact: [
    'CONTACT INFORMATION',
    '────────────────────────────────',
    '',
    '¿Tienes una idea o proyecto?',
    '',
    'GitHub: github.com/isairey',
    'LinkedIn: linkedin.com/in/isaireyes',
    '',
    'Puedes utilizar los enlaces de contacto',
    'disponibles en mi portfolio.',
  ],

  social: [
    'SOCIAL NETWORKS',
    '────────────────────────────────',
    '',
    'GitHub: github.com/isairey',
    'LinkedIn: linkedin.com/in/isaireyes',
    '',
    'Construyendo, aprendiendo e innovando.',
  ],

  neofetch: [
    '       ██████████',
    '      ██        ██',
    '     ██  ◉    ◉  ██',
    '     ██    ▽     ██',
    '      ██  ───  ██',
    '       ██████████',
    '',
    'USER: isai@devblog',
    'OS: Developer',
    'HOST: Mexico',
    'ROLE: Full Stack Developer',
    'BACKEND: Java 17',
    'FRONTEND: React',
    'DATABASE: PostgreSQL',
    'EDITOR: VS Code',
    'STATUS: Building',
  ],
};

function HeroVisual({
  image = '/images/avatar.png',
  name = 'Isaí Reyes',
  role = 'Full Stack Developer',
  technologies = DEFAULT_TECHNOLOGIES,
  showFloatingCards = true,
  className = '',
}: HeroVisualProps) {
  const [imageError, setImageError] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandCount, setCommandCount] = useState(0);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  const suggestions = input.trim()
    ? COMMANDS.filter((command) =>
        command.startsWith(input.trim().toLowerCase()),
      ).slice(0, 5)
    : [];

  useEffect(() => {
    terminalBodyRef.current?.scrollTo({
      top: terminalBodyRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [history]);

  useEffect(() => {
    if (!summaryOpen) return;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSummaryOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [summaryOpen]);

  const executeCommand = (rawCommand: string) => {
    const command = rawCommand.trim();

    if (!command) return;

    const [action, ...args] = command.split(/\s+/);
    const normalizedAction = action.toLowerCase();
    const argument = args.join(' ');

    if (normalizedAction === 'clear') {
      setHistory([]);
      setInput('');
      setHistoryIndex(-1);
      setCommandCount((count) => count + 1);
      return;
    }

    let output: string[];
    let status: TerminalEntry['status'] = 'success';

    switch (normalizedAction) {
      case 'help':
        output = COMMAND_HELP;
        break;

      case 'about':
      case 'whoami':
      case 'skills':
      case 'experience':
      case 'projects':
      case 'education':
      case 'contact':
      case 'social':
      case 'neofetch':
        output = COMMAND_RESPONSES[normalizedAction];
        break;

      case 'github':
        output = [
          'Conectando con GitHub...',
          'Abriendo perfil de desarrollador.',
          'https://github.com/isairey',
        ];

        window.open(
          'https://github.com/isairey',
          '_blank',
          'noopener,noreferrer',
        );
        break;

      case 'date':
        output = [
          new Date().toLocaleString('es-MX', {
            dateStyle: 'full',
            timeStyle: 'short',
          }),
        ];
        break;

      case 'echo':
        if (!argument) {
          output = [
            'ERROR: Falta un argumento.',
            'Uso correcto: echo [mensaje]',
          ];
          status = 'error';
        } else {
          output = [argument];
        }
        break;

      default:
        output = [
          `Comando no encontrado: ${normalizedAction}`,
          '',
          'ERROR: El comando ingresado no existe.',
          'Escribe "help" para consultar los comandos disponibles.',
        ];
        status = 'error';
    }

    setHistory((previous) => [
      ...previous,
      {
        id: nextId.current++,
        command,
        output,
        status,
      },
    ]);

    setCommandCount((count) => count + 1);
    setInput('');
    setHistoryIndex(-1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();

      const commands = history.map((entry) => entry.command);

      if (!commands.length) return;

      const nextIndex =
        historyIndex === -1
          ? commands.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(commands[nextIndex]);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex].command);
      }
    }

    if (event.key === 'Tab' && suggestions.length > 0) {
      event.preventDefault();
      setInput(suggestions[0]);
    }
  };

  return (
    <div className={`hero-visual ${className}`.trim()}>

      {/* PROFILE CARD */}
      <article className="hero-visual__profile-card">
        <div className="hero-visual__profile-header">

          <div className="hero-visual__image-wrapper">
            <div className="hero-visual__image-frame">
              {!imageError && image ? (
                <img
                  src={image}
                  alt={`Fotografía de ${name}`}
                  className="hero-visual__image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  className="hero-visual__fallback"
                  role="img"
                  aria-label={`Avatar de ${name}`}
                >
                  <span>{initials || 'IR'}</span>
                </div>
              )}
            </div>

            <div className="hero-visual__decoration" aria-hidden="true">
              <Sparkles size={22} />
            </div>
          </div>

          <div className="hero-visual__identity">
            <span className="hero-visual__profile-name">
              {name}
            </span>

            <span className="hero-visual__profile-role">
              {role}
            </span>

            <span className="hero-visual__location">
              MÉXICO · REMOTO / HÍBRIDO
            </span>
          </div>

          <span className="hero-visual__status">
            <span />
            DEV
          </span>
        </div>

        <div className="hero-visual__stats">
          {DEFAULT_STATS.map((stat) => (
            <div key={stat.label} className="hero-visual__stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </article>

      {/* PROFESSIONAL SUMMARY */}
      <a
        href="#profile"
        className="hero-visual__summary"
        aria-label="Ver mi perfil profesional"
      >
        <div className="hero-visual__summary-icon">
          <Zap size={24} />
        </div>

        <div className="hero-visual__summary-content">
          <span className="hero-visual__summary-tag">
            RESUMEN · 30S
          </span>

          <strong>
            INGENIERÍA DE SOFTWARE ENFOCADA EN PRODUCCIÓN
          </strong>

          <p>
            Desarrollo backend, APIs, bases de datos y
            aplicaciones orientadas a resolver problemas reales.
          </p>
        </div>

        <ArrowUpRight
          className="hero-visual__summary-arrow"
          size={23}
        />
      </a>

      {/* INTERACTIVE TERMINAL */}
      <section
        className="hero-visual__terminal"
        aria-label="Terminal interactiva"
      >
        <header className="hero-visual__terminal-header">

          <div className="hero-visual__terminal-dots">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-visual__terminal-title">
            <Terminal size={15} />
            <span>isai@devblog: ~</span>
          </div>

          <div className="hero-visual__terminal-counter">
            <span>COMMANDS</span>
            <strong>{String(commandCount).padStart(2, '0')}</strong>
          </div>
        </header>

        <div className="hero-visual__terminal-toolbar">
          <span>
            <Command size={12} />
            INTERACTIVE SHELL
          </span>

          <span className="hero-visual__terminal-online">
            <span />
            SYSTEM ONLINE
          </span>
        </div>

        <div
          className="hero-visual__terminal-body"
          ref={terminalBodyRef}
          onClick={() => inputRef.current?.focus()}
        >
          <div className="terminal-welcome">
            <div className="terminal-welcome__title">
              <span>WELCOME TO MY TERMINAL</span>
              <Sparkles size={15} />
            </div>

            <p>Hola, soy {name}. Bienvenido a mi espacio de desarrollo.</p>

            <p>
              Escribe <strong>help</strong> para consultar los comandos.
            </p>
          </div>

          {history.map((entry) => (
            <div key={entry.id} className="terminal-entry">

              <div className="terminal-entry__command">
                <span className="terminal-prompt">➜</span>
                <span className="terminal-path">~</span>
                <span className="terminal-input-text">
                  {entry.command}
                </span>
              </div>

              <div
                className={`terminal-entry__status terminal-entry__status--${entry.status}`}
              >
                {entry.status === 'success' ? (
                  <CheckCircle2 size={12} />
                ) : (
                  <AlertCircle size={12} />
                )}

                {entry.status === 'success' ? 'SUCCESS' : 'ERROR'}
              </div>

              <div
                className={`terminal-entry__output terminal-entry__output--${entry.status}`}
              >
                {entry.output.map((line, index) => (
                  <div key={`${entry.id}-${index}`}>
                    {line || '\u00A0'}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <form
            className="terminal-input-form"
            onSubmit={handleSubmit}
          >
            <label className="terminal-input__prompt">
              <span>➜</span>
              <span>~</span>
            </label>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe un comando..."
              autoComplete="off"
              spellCheck={false}
              aria-label="Comando de terminal"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Ejecutar comando"
            >
              <ArrowUpRight size={17} />
            </button>
          </form>
        </div>

        <div className="hero-visual__terminal-suggestions">
          <span className="terminal-suggestions__label">
            <Command size={12} />
            COMMANDS
          </span>

          <div className="terminal-suggestions__list">
            {(suggestions.length > 0
              ? suggestions
              : ['help', 'about', 'skills', 'projects']
            ).map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => executeCommand(command)}
              >
                {command}
              </button>
            ))}
          </div>
        </div>

        <footer className="hero-visual__terminal-footer">
          <span>
            <span className="terminal-success">●</span>
            READY TO EXECUTE
          </span>

          <span>UTF-8 / TSX</span>
        </footer>
      </section>

      {/* PORTFOLIO SUMMARY BUTTON */}
      {showFloatingCards && (
        <button
          type="button"
          className="hero-visual__portfolio-button"
          onClick={() => setSummaryOpen(true)}
        >
          <span className="hero-visual__portfolio-icon">
            <FileText size={20} />
          </span>

          <span className="hero-visual__portfolio-text">
            <strong>EXPLORE MY PORTFOLIO</strong>
            <small>Resumen profesional · Proyectos · Experiencia</small>
          </span>

          <ArrowUpRight
            className="hero-visual__portfolio-arrow"
            size={21}
          />
        </button>
      )}

      {/* PORTFOLIO SUMMARY MODAL */}
      {summaryOpen && (
        <div
          className="hero-visual__modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSummaryOpen(false);
            }
          }}
        >
          <section
            className="hero-visual__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <header className="hero-visual__modal-header">
              <div>
                <span className="hero-visual__modal-eyebrow">
                  PORTFOLIO OVERVIEW / 001
                </span>

                <h2 id="portfolio-modal-title">
                  Developer Profile
                </h2>
              </div>

              <button
                type="button"
                className="hero-visual__modal-close"
                onClick={() => setSummaryOpen(false)}
                aria-label="Cerrar resumen"
              >
                <X size={20} />
              </button>
            </header>

            <div className="hero-visual__modal-content">

              <div className="hero-visual__modal-intro">
                <div className="hero-visual__modal-avatar">
                  {!imageError && image ? (
                    <img
                      src={image}
                      alt={name}
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <span>{initials || 'IR'}</span>
                  )}
                </div>

                <div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                  <span className="hero-visual__modal-location">
                    MÉXICO · SOFTWARE ENGINEERING
                  </span>
                </div>
              </div>

              <div className="hero-visual__modal-description">
                <span className="hero-visual__modal-label">
                  <UserRound size={14} />
                  ABOUT ME
                </span>

                <p>
                  Desarrollador Full Stack enfocado en construir
                  soluciones digitales, arquitecturas backend,
                  APIs y aplicaciones orientadas a resolver
                  problemas reales. Me interesa la inteligencia
                  artificial, el Machine Learning y la ingeniería
                  de software.
                </p>
              </div>

              <div className="hero-visual__modal-section">
                <span className="hero-visual__modal-label">
                  <BriefcaseBusiness size={14} />
                  PROFESSIONAL EXPERIENCE
                </span>

                <div className="hero-visual__modal-info-card">
                  <div className="hero-visual__modal-info-top">
                    <strong>Studio Mantis</strong>
                    <span>2025</span>
                  </div>

                  <p>Backend Developer · Lead Engineer</p>

                  <ul>
                    <li>Arquitectura backend de ERP en producción.</li>
                    <li>Java 17 y Spring Boot.</li>
                    <li>PostgreSQL con diseño relacional 3FN.</li>
                    <li>Docker y servicios REST.</li>
                  </ul>
                </div>
              </div>

              <div className="hero-visual__modal-section">
                <span className="hero-visual__modal-label">
                  <Layers3 size={14} />
                  FEATURED PROJECTS
                </span>

                <div className="hero-visual__modal-projects">
                  <article>
                    <span>01 / AI</span>
                    <strong>LabGuardian AI</strong>
                    <p>Calidad y trazabilidad inteligente de muestras clínicas.</p>
                  </article>

                  <article>
                    <span>02 / SOFTWARE</span>
                    <strong>BusTicketSystem</strong>
                    <p>Gestión de transporte y venta de boletos.</p>
                  </article>

                  <article>
                    <span>03 / PLATFORM</span>
                    <strong>ComunitOS</strong>
                    <p>Plataforma de gestión comunitaria.</p>
                  </article>
                </div>
              </div>

              <div className="hero-visual__modal-section">
                <span className="hero-visual__modal-label">
                  <GraduationCap size={14} />
                  EDUCATION
                </span>

                <div className="hero-visual__modal-info-card">
                  <strong>Ingeniería en Sistemas Computacionales</strong>
                  <p>Especialidad en Desarrollo de Software</p>
                  <span>2021 — 2025 · México</span>
                </div>
              </div>

              <div className="hero-visual__modal-section">
                <span className="hero-visual__modal-label">
                  <Database size={14} />
                  TECHNOLOGY STACK
                </span>

                <div className="hero-visual__modal-tech">
                  {[
                    'Java',
                    'Spring Boot',
                    'React',
                    'TypeScript',
                    'Python',
                    'FastAPI',
                    'PostgreSQL',
                    'Docker',
                    'Machine Learning',
                    'Computer Vision',
                  ].map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

            </div>

            <footer className="hero-visual__modal-footer">
              <span>ISAÍ REYES · FULL STACK DEVELOPER</span>

              <a
                href="https://github.com/isairey"
                target="_blank"
                rel="noopener noreferrer"
              >
                
                
                <ArrowUpRight size={14} />
              </a>
            </footer>
          </section>
        </div>
      )}

    </div>
  );
}

export default HeroVisual;
