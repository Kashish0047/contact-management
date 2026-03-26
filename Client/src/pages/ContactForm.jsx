import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createContact, updateContact, getContact } from '../services/api';
import toast from 'react-hot-toast';

const EMPTY = { name: '', email: '', phone: '', company: '', jobTitle: '' };

function ContactForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const { data } = await getContact(id);
        setForm({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          company: data.company || '',
          jobTitle: data.jobTitle || '',
        });
      } catch {
        toast.error('Contact not found');
        navigate('/');
      } finally {
        setFetching(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error('Name and Email are required');
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateContact(id, form);
        toast.success('Contact updated!');
      } else {
        await createContact(form);
        toast.success('Contact added!');
      }
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="loading-wrap">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="form-card">
        <div className="form-title">{isEdit ? '✏️ Edit Contact' : '➕ New Contact'}</div>
        <div className="form-subtitle">
          {isEdit ? 'Update the details below.' : 'Fill in the details to add a new contact.'}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Acme Inc."
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="jobTitle">Job Title</label>
            <input
              id="jobTitle"
              name="jobTitle"
              type="text"
              placeholder="Software Engineer"
              value={form.jobTitle}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <Link to="/" className="btn btn-outline" style={{ flex: 1 }}>
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ flex: 2 }}
            >
              {loading ? '⏳ Saving...' : isEdit ? '💾 Save Changes' : '➕ Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
