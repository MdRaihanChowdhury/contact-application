import React from 'react';
import { useContacts } from '../context/ContactContext';

const DeleteModal = ({ show, onClose, contact }) => {
  const { deleteContact } = useContacts();

  const handleDelete = async () => {
    const success = await deleteContact(contact.id);
    if (success) {
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Delete Contact
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p className="mb-0">
              Are you sure you want to delete the contact <strong>{contact.firstName} {contact.lastName}</strong>?
            </p>
            <p className="text-muted small mt-2">
              This action cannot be undone.
            </p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={handleDelete}>
              <i className="bi bi-trash me-2"></i>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;