
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Tag, Clock } from 'lucide-react';

function formatSubmittedAt(createdAt) {
  if (!createdAt) return null;

  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function ItemCard({ item }) {
  const isLost = item.status === 'lost';
  const submittedLabel = formatSubmittedAt(item.createdAt);

  return (
    <article className={`item-card ${item.claimed ? 'item-card-claimed' : ''}`}>
      <div className="item-card-top">
        <div className="badge-group">
          <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>
            {isLost ? 'Lost' : 'Found'}
          </span>

          {item.claimed && (
            <span className="badge badge-claimed">Resolved</span>
          )}
        </div>

        <span className="item-category">
          <Tag size={13} />
          {item.category}
        </span>
      </div>

      {/* Item Photograph */}
      {item.image && (
        <div className="item-card-image">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
          />
        </div>
      )}

      <h3 className="item-title">{item.name}</h3>

      <p className="item-description">{item.description}</p>

      <div className="item-meta">
        <span>
          <MapPin size={14} />
          {item.location}
        </span>

        <span>
          <Calendar size={14} />
          {item.date}
        </span>

        {submittedLabel && (
          <span>
            <Clock size={14} />
            Reported {submittedLabel}
          </span>
        )}
      </div>

      <Link
        to={`/items/${item.id}`}
        className="btn btn-outline item-card-btn"
      >
        View Details
      </Link>
    </article>
  );
}
