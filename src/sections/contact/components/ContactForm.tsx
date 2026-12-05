
import { useState, type FormEvent } from 'react';
import { Mail, User, MessageSquare } from 'lucide-react';

import ContactField from './ContactField';
import ContactTextarea from './ContactTextarea';
import ContactSubmit, {
  type ContactSubmitStatus,
} from './ContactSubmit';
import ContactSuccess from './ContactSuccess';
import ContactError from './ContactError';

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

  const updateField = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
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
      console.error('Error al enviar el formulario:', error);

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
    >
      <div className="contact-form__fields">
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

      {errorMessage && (
        <ContactError
          title="No se pudo procesar el mensaje"
          message={errorMessage}
          showRetry
          onRetry={() => setErrorMessage('')}
        />
      )}

      <div className="contact-form__footer">
        <p className="contact-form__privacy">
          <span aria-hidden="true">🔒</span>
          Tu información se utilizará únicamente para responder
          a tu mensaje.
        </p>

        <ContactSubmit
          status={status}
          label="Enviar mensaje"
          loadingLabel="Procesando..."
          successLabel="Mensaje procesado"
          fullWidth
        />
      </div>
    </form>
  );
}
