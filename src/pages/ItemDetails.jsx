
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Tag,
  Mail,
  Copy,
  Check,
  CheckCircle,
  AlertCircle,
  Image,
} from 'lucide-react';
import { getItemById, updateItem } from '../services/storage';

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setItem(getItemById(id));
  }, [id]);

  const handleCopyContact = async () => {
    if (!item?.contact) return;

    try {
      await navigator.clipboard.writeText(item.contact);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy contact information:', item.contact);
    }
  };

  const handleToggleClaimed = () => {
    if (!item) return;

    const updated = updateItem(item.id, {
      claimed: !item.claimed,
    });

    if (updated) {
      setItem(updated);
    }
  };

  if (!item) {
    return (
      <section className="page-container">
        <div className="empty-state">
          <AlertCircle size={48} />
          <h1>Item Not Found</h1>
          <p>
            We couldn&apos;t find an item with ID <code>{id}</code>.
            It may have been removed or the link might be incorrect.
          </p>

          <Link to="/browse" className="btn btn-primary">
            <ArrowLeft size={16} />
            Back to Browse Items
          </Link>
        </div>
      </section>
    );
  }

  const isLost = item.status === 'lost';

  return (
    <section className="page-container details-page">
      <Link to="/browse" className="back-link">
        <ArrowLeft size={16} />
        Back to Browse Items
      </Link>

      <article className="details-card">
        <div className="details-header">
          <div className="badge-group">
            <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>
              {isLost ? 'Lost' : 'Found'}
            </span>

            {item.claimed && (
              <span className="badge badge-claimed">
                {isLost ? 'Recovered' : 'Returned / Claimed'}
              </span>
            )}
          </div>

          <h1>{item.name}</h1>
        </div>

        {/* Item Photograph */}
        {item.image ? (
          <div className="details-image">
            <img
              src={item.image}
              alt={item.name}
            />
          </div>
        ) : (
          <div className="details-no-image">
            <Image size={40} />
            <p>No photograph uploaded for this item.</p>
          </div>
        )}

        <p className="details-description">{item.description}</p>

        <div className="details-meta-grid">
          <div className="meta-box">
            <Tag size={18} />
            <div>
              <span className="meta-label">Category</span>
              <strong>{item.category}</strong>
            </div>
          </div>

          <div className="meta-box">
            <MapPin size={18} />
            <div>
              <span className="meta-label">
                {isLost ? 'Last Seen Location' : 'Found Location'}
              </span>
              <strong>{item.location}</strong>
            </div>
          </div>

          <div className="meta-box">
            <Calendar size={18} />
            <div>
              <span className="meta-label">
                {isLost ? 'Date Lost' : 'Date Found'}
              </span>
              <strong>{item.date}</strong>
            </div>
          </div>

          <div className="meta-box">
            <Mail size={18} />
            <div>
              <span className="meta-label">Contact Info</span>
              <strong>{item.contact}</strong>
            </div>
          </div>
        </div>

        <div className="details-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCopyContact}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Contact Copied!' : 'Copy Contact Info'}
          </button>

          <button
            type="button"
            className={`btn ${item.claimed ? 'btn-secondary' : 'btn-success'}`}
            onClick={handleToggleClaimed}
          >
            <CheckCircle size={16} />
            {item.claimed
              ? 'Reopen Report'
              : isLost
              ? 'Mark as Recovered'
              : 'Mark as Claimed / Returned'}
          </button>
        </div>
      </article>
    </section>
  );
}
