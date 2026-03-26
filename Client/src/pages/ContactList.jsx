import { useState, useEffect } from 'react';
import { getContacts, deleteContact } from '../services/api';
import ContactCard from '../components/ContactCard';
import toast from 'react-hot-toast';

function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchContacts = async () => {
    try {
      const { data } = await getContacts();
      setContacts(data);
    } catch (err) {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    try {
      await deleteContact(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      toast.success('Contact deleted');
    } catch {
      toast.error('Failed to delete contact');
    }
  };

  const filtered = contacts.filter((c) =>
    [c.name, c.email, c.company, c.phone]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="page-header">
        <h1>Your Contacts</h1>
        <p>Manage your people, all in one place.</p>
      </div>

      <div className="stats-bar">
        <div className="stat-pill">Total: <strong>{contacts.length}</strong></div>
        {search && (
          <div className="stat-pill">Showing: <strong>{filtered.length}</strong></div>
        )}
      </div>

      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email, company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading-wrap">
          <div className="spinner" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">👤</div>
          <h3>{search ? 'No results found' : 'No contacts yet'}</h3>
          <p>{search ? 'Try a different search.' : 'Click "Add Contact" to get started.'}</p>
        </div>
      ) : (
        <div className="contacts-grid">
          {filtered.map((contact) => (
            <ContactCard
              key={contact._id}
              contact={contact}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ContactList;
