import React from 'react';
import { useContacts } from '../context/ContactContext';
import ContactItem from './ContactItem';

const ContactList = () => {
  const { getFilteredContacts, loading } = useContacts();
  const contacts = getFilteredContacts();

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="no-contact-card text-center py-5">
        <i className="bi bi-person-x display-1 text-muted mb-3"></i>
        <h4 className="text-muted">No Contact Information</h4>
        <p className="text-muted">Try adjusting your search or add a new contact.</p>
      </div>
    );
  }

  return (
    <div className="row">
      {contacts.map(contact => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </div>
  );
};

export default ContactList;