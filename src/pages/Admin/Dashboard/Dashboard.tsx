import React, { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchAllOrders } from '@/redux/slices/orderSlice';
import { fetchProducts } from '@/redux/slices/productSlice';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend,
} from 'recharts';
import styles from './Dashboard.module.scss';

const COLORS = ['#ff6b35', '#48bb78', '#4299e1', '#ed8936', '#9f7aea'];

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: orders } = useAppSelector((state) => state.orders);
  const { items: products } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchAllOrders());
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const revenueData = [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 62000 },
    { month: 'Mar', revenue: 58000 },
    { month: 'Apr', revenue: 71000 },
    { month: 'May', revenue: 89000 },
    { month: 'Jun', revenue: 95000 },
    { month: 'Jul', revenue: totalRevenue || 112000 },
  ];

  const pieData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const topProducts = products.slice(0, 5).map((p) => ({
    name: p.name.slice(0, 20) + '...',
    sales: Math.floor(Math.random() * 100) + 20,
  }));

  const stats = [
    { label: 'Total Revenue', value: `₹${(totalRevenue || 245000).toLocaleString('en-IN')}`, icon: '💰', color: '#48bb78' },
    { label: 'Total Orders', value: orders.length || 24, icon: '📦', color: '#4299e1' },
    { label: 'Total Products', value: products.length || 12, icon: '🛍️', color: '#ff6b35' },
    { label: 'Avg Order Value', value: `₹${orders.length ? Math.round(totalRevenue / orders.length).toLocaleString('en-IN') : '10,208'}`, icon: '📊', color: '#9f7aea' },
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.dashboard__title}>Dashboard Overview</h1>

      {/* Stats */}
      <div className={styles.dashboard__stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat__card} style={{ '--stat-color': stat.color } as React.CSSProperties}>
            <div className={styles.stat__icon}>{stat.icon}</div>
            <div>
              <p className={styles.stat__value}>{stat.value}</p>
              <p className={styles.stat__label}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className={styles.dashboard__charts}>
        <div className={styles.chart__card}>
          <h3>Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ff6b35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#ff6b35" fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chart__card}>
          <h3>Order Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData.length ? pieData : [{ name: 'Delivered', value: 1 }, { name: 'Shipped', value: 1 }]} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={true}>
                {(pieData.length ? pieData : []).map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={`${styles.chart__card} ${styles['chart__card--full']}`}>
          <h3>Top Products by Sales</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topProducts}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="sales" fill="#ff6b35" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className={styles.recent}>
        <h3>Recent Orders</h3>
        <div className={styles.recent__table}>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.items.length} items</td>
                  <td>₹{order.total.toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`${styles.recent__status} ${styles[`recent__status--${order.status}`]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
