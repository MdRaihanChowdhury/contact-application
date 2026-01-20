import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ContactProvider } from './context/ContactContext';
import Home from './pages/Home';
import AddContact from './pages/AddContact';

function App() {
  return (
    <ContactProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-contact" element={<AddContact />} />
        </Routes>
      </Router>
    </ContactProvider>
  );
}

export default App;