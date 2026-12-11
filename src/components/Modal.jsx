
import React, { useEffect } from 'react';
import Icon from './Icon';

function Modal({ open, title, onClose, children }) {

  useEffect(() => {
    if (open) {
      function handleKey(e) {
        if (e.key === 'Escape') {
          onClose();
        }
      }

      document.addEventListener('keydown', handleKey);

      return () => {
        document.removeEventListener('keydown', handleKey);
      };
    }
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >

      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >

        <div className="modal-header">
          <h3>{title}</h3>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Fermer"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className="modal-body">
          {children}
        </div>

      </div>
    </div>
  );
}

export default Modal;
