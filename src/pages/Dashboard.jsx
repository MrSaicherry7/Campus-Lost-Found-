import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import { getItems } from '../services/storage';
import ItemCard from '../components/ItemCard';

export default function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
  }, []);

  const totalCount = items.length;
  const lostCount = items.filter((item) => item.status === 'lost').length;
  const foundCount = items.filter((item) => item.status === 'found').length;
  const recentItems = items.slice(0, 4);

  return (
    <section className="page-container">
      <div className="hero">
        <h1>Campus Lost &amp; Found</h1>
        <p>
          A centralized board for students and campus help desks to report missing items,
          list found belongings, and reunite them faster.
        </p>
        <div className="hero-actions">
          <Link to="/report-lost" className="btn btn-primary">
            <PlusCircle size={18} />
            Report Lost Item
          </Link>
          <Link to="/report-found" className="btn btn-success">
            <PlusCircle size={18} />
            Report Found Item
          </Link>
          <Link to="/browse" className="btn btn-secondary">
            <Search size={18} />
            Browse All Items
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Reports</span>
          <strong className="stat-value">{totalCount}</strong>
        </div>
        <div className="stat-card stat-lost">
          <span className="stat-label">Lost Items</span>
          <strong className="stat-value">{lostCount}</strong>
        </div>
        <div className="stat-card stat-found">
          <span className="stat-label">Found Items</span>
          <strong className="stat-value">{foundCount}</strong>
        </div>
      </div>

      <div className="section-header">
        <h2>Recent Reports</h2>
        <Link to="/browse" className="link-inline">
          View all &rarr;
        </Link>
      </div>

      {recentItems.length > 0 ? (
        <div className="items-grid">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No items have been reported yet.</p>
        </div>
      )}
    </section>
  );
}