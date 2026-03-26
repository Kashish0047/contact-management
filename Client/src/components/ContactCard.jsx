import { Link } from 'react-router-dom';

function ContactCard({ contact, onDelete }) {
  const initial = contact.name?.charAt(0).toUpperCase() || '?';

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-avatar">{initial}</div>
        <div>
          <div className="card-name">{contact.name}</div>
          {contact.jobTitle && <div className="card-job">{contact.jobTitle}</div>}
        </div>
      </div>

      <div className="card-info">
        {contact.email && (
          <div className="card-info-row">
            <span className="icon">✉️</span>
            <span>{contact.email}</span>
          </div>
        )}
        {contact.phone && (
          <div className="card-info-row">
            <span className="icon">📞</span>
            <span>{contact.phone}</span>
          </div>
        )}
        {contact.company && (
          <div className="card-info-row">
            <span className="icon">🏢</span>
            <span>{contact.company}</span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <Link to={`/edit/${contact._id}`} className="btn btn-outline">
          ✏️ Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDelete(contact._id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default ContactCard;
