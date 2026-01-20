import React, { useState } from 'react';
import ViewModal from './ViewModal';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal';

const ContactItem = ({ contact }) => {
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <>
      <div className="col-md-6 col-lg-4 mb-4">
        <div className="card contact-card h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h5 className="card-title mb-1">
                  {contact.firstName} {contact.lastName}
                </h5>
                <p className="text-muted small mb-0">
                  <i className="bi bi-envelope me-2"></i>
                  {contact.email}
                </p>
              </div>
              <div className="avatar-circle">
                {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
              </div>
            </div>
            
            <p className="card-text">
              <i className="bi bi-telephone me-2"></i>
              {contact.phone}
            </p>
            
            <div className="action-buttons mt-3">
              <button
                className="btn btn-sm btn-info me-2"
                onClick={() => setShowViewModal(true)}
                title="View Details"
              >
                <i className="bi bi-eye"></i>
              </button>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => setShowEditModal(true)}
                title="Edit Contact"
              >
                <i className="bi bi-pencil"></i>
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => setShowDeleteModal(true)}
                title="Delete Contact"
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ViewModal
        show={showViewModal}
        onClose={() => setShowViewModal(false)}
        contact={contact}
        onEdit={() => {
          setShowViewModal(false);
          setShowEditModal(true);
        }}
      />

      <EditModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        contact={contact}
      />

      <DeleteModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        contact={contact}
      />
    </>
  );
};

export default ContactItem;