import React from 'react';
import { useContacts } from '../context/ContactContext';

const SearchFilter = () => {
  const { searchTerm, setSearchTerm, sortBy, setSortBy } = useContacts();

  return (
    <div className="row mb-4">
      <div className="col-md-6">
        <div className="input-group">
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="col-md-6">
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="firstName">First Name (A → Z)</option>
          <option value="lastName">Last Name (A → Z)</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </div>
  );
};

export default SearchFilter;