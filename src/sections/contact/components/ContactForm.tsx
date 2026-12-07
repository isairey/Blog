
import { useState, type FormEvent } from 'react';

import {
  Mail,
  User,
  MessageSquare,
  Send,
  ShieldCheck,
  Terminal,
  ArrowDown,
  Sparkles,
} from 'lucide-react';

import ContactField from './ContactField';
import ContactTextarea from './ContactTextarea';
import ContactSubmit, {
  type ContactSubmitStatus,
} from './ContactSubmit';
import ContactSuccess from './ContactSuccess';
import ContactError from './ContactError';

import './ContactForm.css';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => Promise<void>;
  recipient?: string;
  className?: string;
}

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm({
  onSubmit,
  recipient = 'isai.reyes.dev@gmail.com',
  className = '',
}: ContactFormProps) {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [status, setStatus] =
    useState<ContactSubmitStatus>('idle');

  const [errorMessage, setErrorMessage] =
    useState('');

  const completedFields = Object.values(formData).filter(
    (value) => value.trim().length > 0,
  ).length;

  const progress = (completedFields / 4) * 100;

  const updateField = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setStatus('idle');
    setErrorMessage('');
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (status === 'loading') {
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      if (onSubmit) {
        await onSubmit(formData);

        setStatus('success');
        return;
      }

      const subject = encodeURIComponent(
        formData.subject || 'Nuevo mensaje desde DevBlog',
      );

      const body = encodeURIComponent(
        [
          `Nombre: ${formData.name}`,
          `Correo: ${formData.email}`,
          '',
          'Mensaje:',
          formData.message,
        ].join('\n'),
      );

      const mailtoUrl =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

      window.location.href = mailtoUrl;

      setStatus('success');
    } catch (error) {
      console.error(
        'Error al enviar el formulario:',
        error,
      );

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Ocurrió un error inesperado. Inténtalo nuevamente.',
      );

      setStatus('idle');
    }
  };

  if (status === 'success') {
    const usesEmailClient = !onSubmit;

    return (
      <ContactSuccess
        title={
          usesEmailClient
            ? 'Tu correo está listo'
            : '¡Mensaje enviado!'
        }
        message={
          usesEmailClient
            ? 'Se abrió tu aplicación de correo con el mensaje preparado. Revisa los datos y envíalo desde allí.'
            : 'Tu mensaje fue recibido correctamente. Me pondré en contacto contigo lo antes posible.'
        }
        showIcon
        showEmail={false}
        actionLabel="Enviar otro mensaje"
        onAction={resetForm}
        className={className}
      />
    );
  }

  return (
    <form
      className={`contact-form ${className}`.trim()}
      onSubmit={handleSubmit}
      noValidate={false}
      aria-busy={status === 'loading'}
    >
      {/* =====================================
          FORM HEADER
      ====================================== */}

      <div className="contact-form__header">
        <div className="contact-form__header-top">
          <div className="contact-form__terminal">
            <Terminal size={15} aria-hidden="true" />
            <span>NEW_MESSAGE.exe</span>
          </div>

          <span className="contact-form__form-id">
            FORM_001
          </span>
        </div>

        <div className="contact-form__heading">
          <div className="contact-form__heading-copy">
            <span className="contact-form__eyebrow">
              <span className="contact-form__eyebrow-dot" />
              START A CONVERSATION
            </span>

            <h3 className="contact-form__title">
              CUÉNTAME
              <br />
              <span>TU IDEA.</span>
            </h3>
          </div>

          <div className="contact-form__heading-icon">
            <Send
              size={29}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>✳</span>
          </div>
        </div>

        <p className="contact-form__description">
          Completa los siguientes campos y hablemos de lo que
          podemos construir juntos.
        </p>

        {/* Progress */}
        <div className="contact-form__progress">
          <div className="contact-form__progress-info">
            <span>FORMULARIO</span>
            <span>
              {completedFields}/4 CAMPOS COMPLETADOS
            </span>
          </div>

          <div
            className="contact-form__progress-track"
            role="progressbar"
            aria-label="Campos completados"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={completedFields}
          >
            <span
              className="contact-form__progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* =====================================
          FORM FIELDS
      ====================================== */}

      <div className="contact-form__fields">
        <div className="contact-form__section-heading">
          <span className="contact-form__section-number">
            01
          </span>

          <div>
            <h4>DATOS DE CONTACTO</h4>
            <p>Primero, dime cómo puedo localizarte.</p>
          </div>

          <User
            size={19}
            aria-hidden="true"
            className="contact-form__section-icon"
          />
        </div>

        <div className="contact-form__row">
          <ContactField
            label="Nombre completo"
            name="name"
            type="text"
            placeholder="¿Cómo te llamas?"
            icon={User}
            autoComplete="name"
            value={formData.name}
            onChange={(event) =>
              updateField('name', event.target.value)
            }
            required
            minLength={2}
            maxLength={80}
          />

          <ContactField
            label="Correo electrónico"
            name="email"
            type="email"
            placeholder="correo@ejemplo.com"
            icon={Mail}
            autoComplete="email"
            value={formData.email}
            onChange={(event) =>
              updateField('email', event.target.value)
            }
            required
            maxLength={120}
          />
        </div>

        <div className="contact-form__divider">
          <span />
          <span>DETALLES DEL PROYECTO</span>
          <span />
        </div>

        <div className="contact-form__section-heading">
          <span className="contact-form__section-number contact-form__section-number--purple">
            02
          </span>

          <div>
            <h4>HABLEMOS DE TU IDEA</h4>
            <p>Cuéntame qué tienes en mente.</p>
          </div>

          <MessageSquare
            size={19}
            aria-hidden="true"
            className="contact-form__section-icon"
          />
        </div>

        <ContactField
          label="Asunto"
          name="subject"
          type="text"
          placeholder="¿Sobre qué te gustaría hablar?"
          icon={MessageSquare}
          value={formData.subject}
          onChange={(event) =>
            updateField('subject', event.target.value)
          }
          required
          minLength={3}
          maxLength={120}
        />

        <ContactTextarea
          label="Mensaje"
          name="message"
          placeholder="Cuéntame un poco sobre tu idea, proyecto u oportunidad..."
          value={formData.message}
          onChange={(event) =>
            updateField('message', event.target.value)
          }
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          showCharacterCount
        />
      </div>

      {/* =====================================
          ERROR MESSAGE
      ====================================== */}

      {errorMessage && (
        <ContactError
          title="No se pudo procesar el mensaje"
          message={errorMessage}
          showRetry
          onRetry={() => setErrorMessage('')}
        />
      )}

      {/* =====================================
          FORM FOOTER
      ====================================== */}

      <div className="contact-form__footer">
        <div className="contact-form__privacy">
          <div className="contact-form__privacy-icon">
            <ShieldCheck
              size={19}
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </div>

          <div className="contact-form__privacy-copy">
            <strong>TU INFORMACIÓN ESTÁ SEGURA</strong>
            <p>
              Tus datos se utilizarán únicamente para responder
              a tu mensaje.
            </p>
          </div>

          <span className="contact-form__privacy-lock">
            SECURE
          </span>
        </div>

        <div className="contact-form__submit-area">
          <div className="contact-form__submit-note">
            <Sparkles size={14} aria-hidden="true" />
            <span>UN BUEN PROYECTO COMIENZA CON UNA IDEA.</span>
          </div>

          <ContactSubmit
            status={status}
            label="Enviar mensaje"
            loadingLabel="Procesando..."
            successLabel="Mensaje procesado"
            fullWidth
          />
        </div>

        <div className="contact-form__bottom">
          <span>POWERED BY CREATIVITY</span>
          <span>
            <ArrowDown size={12} aria-hidden="true" />
            END OF FORM
          </span>
        </div>
      </div>
    </form>
  );
}
