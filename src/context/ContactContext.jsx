import React, { createContext, useContext, useState, useEffect } from 'react';

const ContactContext = createContext();

export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within ContactProvider');
  }
  return context;
};

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  const API_URL = 'http://localhost:3001/contacts';

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch contacts');
      const data = await response.json();
      setContacts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (contact) => {
    try {
      const newContact = {
        ...contact,
        createdAt: new Date().toISOString()
      };
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newContact)
      });
      
      if (!response.ok) throw new Error('Failed to add contact');
      const addedContact = await response.json();
      setContacts([...contacts, addedContact]);
      return true;
    } catch (err) {
      setError(err.message);
      console.error(err);
      return false;
    }
  };

  const updateContact = async (id, updatedContact) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedContact)
      });
      
      if (!response.ok) throw new Error('Failed to update contact');
      const updated = await response.json();
      setContacts(contacts.map(c => c.id === id ? updated : c));
      return true;
    } catch (err) {
      setError(err.message);
      console.error(err);
      return false;
    }
  };

  const deleteContact = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) throw new Error('Failed to delete contact');
      setContacts(contacts.filter(c => c.id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      console.error(err);
      return false;
    }
  };

  const getFilteredContacts = () => {
    let filtered = [...contacts];

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(contact =>
        contact.firstName?.toLowerCase().includes(searchLower) ||
        contact.lastName?.toLowerCase().includes(searchLower) ||
        contact.email?.toLowerCase().includes(searchLower) ||
        contact.phone?.includes(searchTerm)
      );
    }

    if (sortBy === 'firstName') {
      filtered.sort((a, b) => a.firstName.localeCompare(b.firstName));
    } else if (sortBy === 'lastName') {
      filtered.sort((a, b) => a.lastName.localeCompare(b.lastName));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    return filtered;
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const value = {
    contacts,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    fetchContacts,
    addContact,
    updateContact,
    deleteContact,
    getFilteredContacts
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};

// Default export যোগ করুন
export default ContactProvider;