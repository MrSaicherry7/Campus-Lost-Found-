
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import { getItems } from '../services/storage';
import ItemCard from '../components/ItemCard';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export default function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
  }, []);

  const totalCount = items.length;
  const lostCount = items.filter(
    (item) => item.status === 'lost'
  ).length;

  const foundCount = items.filter(
    (item) => item.status === 'found'
  ).length;

  const chartData = [
    { name: 'Lost Items', value: lostCount },
    { name: 'Found Items', value: foundCount },
  ];

  const COLORS = ['#F97316', '#22C55E'];

  const categoryData = Object.values(
    items.reduce((acc, item) => {
      const category = item.category || 'Other';

      if (!acc[category]) {
        acc[category] = { category, count: 0 };
      }

      acc[category].count += 1;

      return acc;
    }, {})
  );

  const recentItems = items.slice(0, 4);

  return (
    <section className="page-container">

      {/* Hero Section */}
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

      {/* Statistics Section */}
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

      {/* Analytics Charts Section */}
      <div className="charts-grid">

        {/* Pie Chart */}
        <div className="chart-card">
          <h2>Lost vs Found Items</h2>

          {totalCount > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  nameKey="name"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No reports available to display.</p>
          )}
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <h2>Reports by Category</h2>

          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="count"
                  name="Number of Reports"
                  fill="#6366F1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No category reports available.</p>
          )}
        </div>

      </div>

      {/* Recent Reports Section */}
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
