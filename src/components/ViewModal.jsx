import React from 'react';

const ViewModal = ({ show, onClose, contact, onEdit }) => {
  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Contact Details</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="text-center mb-4">
              <div className="avatar-circle-large mx-auto mb-3">
                {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
              </div>
              <h4>{contact.firstName} {contact.lastName}</h4>
            </div>
            
            <div className="contact-details">
              <div className="detail-item mb-3">
                <label className="text-muted small">Email</label>
                <p className="mb-0">
                  <i className="bi bi-envelope me-2"></i>
                  {contact.email}
                </p>
              </div>
              
              <div className="detail-item mb-3">
                <label className="text-muted small">Phone</label>
                <p className="mb-0">
                  <i className="bi bi-telephone me-2"></i>
                  {contact.phone}
                </p>
              </div>
              
              {contact.address && (
                <div className="detail-item mb-3">
                  <label className="text-muted small">Address</label>
                  <p className="mb-0">
                    <i className="bi bi-geo-alt me-2"></i>
                    {contact.address}
                  </p>
                </div>
              )}
              
              <div className="detail-item">
                <label className="text-muted small">Added On</label>
                <p className="mb-0">
                  <i className="bi bi-calendar me-2"></i>
                  {new Date(contact.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="button" className="btn btn-warning" onClick={onEdit}>
              <i className="bi bi-pencil me-2"></i>
              Edit Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;