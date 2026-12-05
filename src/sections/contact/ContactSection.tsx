
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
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
        {/* Header */}
        <header className="contact-section__header">
          <span className="contact-section__eyebrow">
            <MessageCircle size={15} aria-hidden="true" />
            Hablemos de tu próximo proyecto
          </span>

          <h2
            id="contact-section-title"
            className="contact-section__title"
          >
            Construyamos algo
            <span className="contact-section__title-highlight">
              {' '}extraordinario.
            </span>
          </h2>

          <p className="contact-section__description">
            ¿Tienes una idea, una oportunidad laboral o un proyecto
            interesante? Estoy abierto a colaborar y crear soluciones
            tecnológicas que generen un impacto real.
          </p>
        </header>

        {/* Main content */}
        <div className="contact-section__content">
          {/* Contact information */}
          <aside className="contact-section__sidebar">
            <div className="contact-section__sidebar-heading">
              <span className="contact-section__label">
                Información de contacto
              </span>

              <h3 className="contact-section__subtitle">
                Conectemos.
              </h3>

              <p className="contact-section__sidebar-description">
                Puedes escribirme directamente o encontrarme
                en mis plataformas profesionales.
              </p>
            </div>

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
                icon={Sparkles}
                label="Disponibilidad"
                value="Abierto a oportunidades"
              />
            </div>

            <div className="contact-section__socials">
              <ContactSocials />
            </div>

            <div className="contact-section__availability">
              <span className="contact-section__availability-dot" />

              <span>
                Disponible para nuevos proyectos
              </span>
            </div>
          </aside>

          {/* Contact form */}
          <div className="contact-section__form-wrapper">
            <div className="contact-section__form-heading">
              <div>
                <span className="contact-section__label">
                  Envíame un mensaje
                </span>

                <h3 className="contact-section__subtitle">
                  Cuéntame tu idea.
                </h3>
              </div>

              <Send
                className="contact-section__form-icon"
                size={28}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <p className="contact-section__form-description">
              Completa el formulario y me pondré en contacto contigo
              lo antes posible.
            </p>

            <ContactForm />
          </div>
        </div>

        {/* Footer call to action */}
        <div className="contact-section__bottom">
          <div className="contact-section__bottom-content">
            <span className="contact-section__bottom-eyebrow">
              ¿Prefieres GitHub?
            </span>

            <p>
              Explora mis proyectos, experimentos y contribuciones.
            </p>
          </div>

          <a
            href="https://github.com/isairey"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-section__github-link"
          >
            Visitar GitHub
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
