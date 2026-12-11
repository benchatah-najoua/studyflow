
import React, { createContext, useContext, useState } from 'react';
import Icon from '../components/Icon';

const ToastContext = createContext({
  notify: () => {}
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {

  const [toasts, setToasts] = useState([]);

  function notify(message, type = 'success') {

    const id = Date.now() + Math.random();

    setToasts([
      ...toasts,
      { id, message, type }
    ]);

    setTimeout(() => {

      setToasts((oldToasts) => {
        return oldToasts.filter((toast) => toast.id !== id);
      });

    }, 3200);
  }

  return (
    <ToastContext.Provider value={{ notify }}>

      {children}

      <div
        className="toast-stack"
        role="status"
        aria-live="polite"
      >

        {toasts.map((toast) => (

          <div
            key={toast.id}
            className={`toast toast-${toast.type}`}
          >

            <Icon
              name={toast.type === 'error' ? 'alert' : 'check'}
              size={18}
            />

            <span>{toast.message}</span>

          </div>

        ))}

      </div>

    </ToastContext.Provider>
  );
}
