
import React from 'react';
import Modal from './Modal';

function ConfirmDialog({
  open,
  title = 'Confirmer la suppression',
  message,
  onConfirm,
  onCancel
}) {
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
    >
      <p className="confirm-text">
        {message}
      </p>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onCancel}
        >
          Annuler
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onClick={onConfirm}
        >
          Supprimer
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
