import React from 'react';
import { Link } from 'react-router-dom';
import SearchFilter from '../components/SearchFilter';
import ContactList from '../components/ContactList';
import { useContacts } from '../context/ContactContext';

function Home() {
  const { contacts } = useContacts();

  return (
    <div className="container py-5">
      <div className="header-section mb-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="mb-2">
              <i className="bi bi-person-lines-fill me-2"></i>
              Contact Manager
            </h1>
            <p className="text-muted mb-0">
              Manage your contacts efficiently
            </p>
          </div>
          <Link to="/add-contact" className="btn btn-primary btn-lg">
            <i className="bi bi-plus-circle me-2"></i>
            Add New
          </Link>
        </div>
        
        <div className="stats-card mb-4">
          <div className="row text-center">
            <div className="col">
              <h3 className="mb-0">{contacts.length}</h3>
              <small className="text-white">Total Contacts</small>
            </div>
          </div>
        </div>
      </div>

      <SearchFilter />
      <ContactList />
    </div>
  );
}

export default Home;