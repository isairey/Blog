
import { useUI } from '../../../context/UIContext';

import Toast from './Toast';

import './Toast.css';

export interface ToastContainerProps {
  position?:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';

  maxVisible?: number;
}

function ToastContainer({
  position = 'top-right',
  maxVisible = 5,
}: ToastContainerProps) {
  const { toasts, removeToast } = useUI();

  const visibleToasts = toasts.slice(-maxVisible);

  return (
    <div
      className={`toast-container toast-container--${position}`}
      aria-label="Notificaciones"
    >
      {visibleToasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={removeToast}
        />
      ))}
    </div>
  );
}

export default ToastContainer;
