import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ContactList from './pages/ContactList';
import ContactForm from './pages/ContactForm';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">📋 ContactManager</Link>
      <Link to="/add" className="navbar-btn">+ Add Contact</Link>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a2e',
            color: '#e2e8f0',
            border: '1px solid #2a2a4a',
          },
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<ContactList />} />
        <Route path="/add" element={<ContactForm />} />
        <Route path="/edit/:id" element={<ContactForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
