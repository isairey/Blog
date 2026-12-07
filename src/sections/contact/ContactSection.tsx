
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

import './ContactSection.css';

import ContactInfo from './components/ContactInfo';
import ContactForm from './components/ContactForm';
import ContactSocials from './components/ContactSocials';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-section-title"
    >
      <div className="contact-section__container">

        {/* Decorative elements */}
        <span className="contact-section__deco contact-section__deco--plus">+</span>
        <span className="contact-section__deco contact-section__deco--star">✳</span>
        <span className="contact-section__deco contact-section__deco--asterisk">✳</span>
        <span className="contact-section__deco contact-section__deco--code">{'{ }'}</span>

        {/* HEADER */}
        <header className="contact-section__header">

          <div className="contact-section__topline">
            <div className="contact-section__eyebrow">
              <span className="contact-section__eyebrow-icon">
                <MessageCircle size={17} />
              </span>
              <span>¿TIENES ALGO EN MENTE?</span>
            </div>

            <div className="contact-section__counter">
              <span>04</span>
              <span className="contact-section__counter-divider" />
              <span>CONTACTO</span>
            </div>
          </div>

          <div className="contact-section__hero">
            <div className="contact-section__hero-copy">
              <span className="contact-section__hero-overline">
                LET'S BUILD SOMETHING GREAT
              </span>

              <h2
                id="contact-section-title"
                className="contact-section__title"
              >
                HAGAMOS
                <br />
                <span className="contact-section__title-highlight">
                  ALGO
                </span>
                <br />
                <span className="contact-section__title-highlight">
                  INCREÍBLE.
                </span>
              </h2>

              <div className="contact-section__hero-bottom">
                <span className="contact-section__hero-arrow">
                  <ArrowDown size={24} />
                </span>

                <p>
                  Las grandes soluciones comienzan con una conversación.
                  Cuéntame qué tienes en mente y hagámoslo realidad.
                </p>
              </div>
            </div>

            <div className="contact-section__hero-art">
              <div className="contact-section__art-card">
                <div className="contact-section__art-top">
                  <Terminal size={17} />
                  <span>INITIATE_CONTACT</span>
                  <span>●</span>
                </div>

                <div className="contact-section__art-content">
                  <span className="contact-section__art-bracket">{'<'}</span>
                  <span className="contact-section__art-symbol">✳</span>
                  <span className="contact-section__art-bracket">{'/>'}</span>
                </div>

                <div className="contact-section__art-bottom">
                  <span>IDEA</span>
                  <span>→</span>
                  <span>PROJECT</span>
                  <span>→</span>
                  <span>IMPACT</span>
                </div>
              </div>

              <div className="contact-section__art-sticker">
                <Sparkles size={19} />
                <span>LET'S<br />CREATE!</span>
              </div>

              <span className="contact-section__art-number">01—04</span>
            </div>
          </div>

          <div className="contact-section__marquee">
            <div className="contact-section__marquee-track">
              {Array.from({ length: 4 }).map((_, index) => (
                <span key={index}>
                  IDEAS INTO REALITY
                  <span className="contact-section__marquee-star">✳</span>
                  LET'S COLLABORATE
                  <span className="contact-section__marquee-star">✳</span>
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* MAIN CONTACT */}
        <div className="contact-section__content">

          {/* LEFT PANEL */}
          <aside className="contact-section__sidebar">

            <div className="contact-section__sidebar-top">
              <span className="contact-section__block-number">01 / CONNECT</span>
              <span className="contact-section__sidebar-symbol">↘</span>
            </div>

            <div className="contact-section__sidebar-title">
              <span>ENCUÉNTRAME</span>
              <h3>
                Hablemos
                <br />
                de negocios<span>.</span>
              </h3>
            </div>

            <p className="contact-section__sidebar-description">
              Ya sea una idea, una colaboración o una oportunidad
              profesional, siempre estoy abierto a conocer nuevos retos.
            </p>

            <div className="contact-section__info">
              <ContactInfo
                icon={Mail}
                label="Correo electrónico"
                value="isai.reyes.dev@gmail.com"
                href="mailto:isai.reyes.dev@gmail.com"
              />

              <ContactInfo
                icon={MapPin}
                label="Ubicación"
                value="Oaxaca, México"
              />

              <ContactInfo
                icon={Zap}
                label="Disponibilidad"
                value="Abierto a oportunidades"
              />
            </div>

            <div className="contact-section__socials">
              <div className="contact-section__socials-heading">
                <span>OTROS CANALES</span>
                <span>03</span>
              </div>

              <ContactSocials />
            </div>

            <div className="contact-section__availability">
              <span className="contact-section__availability-dot" />

              <div>
                <strong>OPEN TO WORK</strong>
                <span>Disponible para nuevos proyectos</span>
              </div>

              <ArrowUpRight size={21} />
            </div>

            <span className="contact-section__sidebar-decoration">✳</span>
          </aside>

          {/* RIGHT PANEL */}
          <div
            id="contact-form"
            className="contact-section__form-wrapper"
          >
            <div className="contact-section__form-topbar">
              <div className="contact-section__window-controls">
                <span />
                <span />
                <span />
              </div>

              <span className="contact-section__terminal-title">
                <Terminal size={14} />
                SEND_A_MESSAGE.exe
              </span>

              <span className="contact-section__terminal-status">
                ONLINE
              </span>
            </div>

            <div className="contact-section__form-inner">

              <div className="contact-section__form-heading">
                <div>
                  <span className="contact-section__form-kicker">
                    02 / START A PROJECT
                  </span>

                  <h3>
                    CUÉNTAME
                    <br />
                    TU <span>IDEA.</span>
                  </h3>
                </div>

                <div className="contact-section__form-stamp">
                  <Send size={28} />
                  <span>YOUR<br />MESSAGE</span>
                </div>
              </div>

              <p className="contact-section__form-description">
                Completa los siguientes campos. Me encantaría conocer
                los detalles de tu proyecto y encontrar la mejor forma
                de hacerlo realidad.
              </p>

              <div className="contact-section__form-separator">
                <span>MESSAGE DETAILS</span>
                <span />
                <span>01—04</span>
              </div>

              <ContactForm />
            </div>

            <div className="contact-section__form-bottom">
              <span>NO IDEA IS TOO BIG.</span>
              <span>MADE WITH CURIOSITY <Sparkles size={13} /></span>
            </div>
          </div>
        </div>

        {/* GITHUB CTA */}
        <div className="contact-section__bottom">

          <div className="contact-section__bottom-left">
            <div className="contact-section__github-icon">
              <ArrowUpRight size={16} />
            </div>

            <div>
              <span>03 / EXPLORE MY WORK</span>
              <h3>EL CÓDIGO TAMBIÉN HABLA.</h3>
              <p>
                Explora mis proyectos, experimentos y contribuciones.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/isairey"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-section__github-link"
          >
            <span>VISITAR GITHUB</span>
            <ArrowUpRight size={22} />
          </a>

          <span className="contact-section__bottom-decoration">GIT</span>
        </div>

        {/* FOOTER */}
        <footer className="contact-section__closing">
          <span>ISAÍ REYES — FULL STACK DEVELOPER</span>
          <span>BUILD. CREATE. REPEAT. ✳</span>
          <span>04 / 04</span>
        </footer>

      </div>
    </section>
  );
}
