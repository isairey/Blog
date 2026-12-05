
import type { Toast as ToastData } from '../../../context/UIContext';

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';

import './Toast.css';

export interface ToastProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

const TOAST_CONFIG = {
  success: {
    icon: CheckCircle2,
    title: 'Éxito',
  },
  error: {
    icon: XCircle,
    title: 'Error',
  },
  warning: {
    icon: AlertTriangle,
    title: 'Advertencia',
  },
  info: {
    icon: Info,
    title: 'Información',
  },
} as const;

function Toast({ toast, onClose }: ToastProps) {
  const config = TOAST_CONFIG[toast.type];
  const Icon = config.icon;

  const handleClose = () => {
    onClose(toast.id);
  };

  return (
    <article
      className={`toast toast--${toast.type}`}
      role={toast.type === 'error' ? 'alert' : 'status'}
      aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
    >
      <div className="toast__icon">
        <Icon size={21} strokeWidth={2} />
      </div>

      <div className="toast__content">
        <strong className="toast__title">
          {config.title}
        </strong>

        <p className="toast__message">
          {toast.message}
        </p>
      </div>

      <button
        type="button"
        className="toast__close"
        onClick={handleClose}
        aria-label="Cerrar notificación"
      >
        <X size={17} />
      </button>
    </article>
  );
}

export default Toast;
