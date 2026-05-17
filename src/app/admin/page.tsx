'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { products } from '@/utils/products';

type Tab = 'dashboard' | 'products' | 'orders' | 'customers' | 'analytics';

const mockAnalytics = {
  revenue: '$47,830',
  orders: 156,
  customers: 2847,
  avgOrder: '$306',
};

const mockRecentOrders = [
  { id: 'HS-3001', customer: 'Sarah L.', total: '$480', status: 'Processing', date: '2 hours ago' },
  { id: 'HS-3002', customer: 'James C.', total: '$285', status: 'Shipped', date: '5 hours ago' },
  { id: 'HS-3003', customer: 'Maria G.', total: '$690', status: 'Delivered', date: '1 day ago' },
  { id: 'HS-3004', customer: 'Alex P.', total: '$195', status: 'Processing', date: '1 day ago' },
  { id: 'HS-3005', customer: 'Emma W.', total: '$345', status: 'Shipped', date: '2 days ago' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'products', label: 'Products' },
    { id: 'orders', label: 'Orders' },
    { id: 'customers', label: 'Customers' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-main">
        <FadeIn>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-serif text-dark">Admin Dashboard</h1>
              <p className="text-sm text-dark/40">Manage your HELLEIN SILVER platform</p>
            </div>
            <GlassButton variant="primary" size="sm">
              Add Product
            </GlassButton>
          </div>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.1}>
          <div className="flex gap-1 mb-10 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-dark text-cream'
                    : 'text-dark/50 hover:text-dark hover:bg-dark/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {Object.entries(mockAnalytics).map(([key, value]) => (
                <GlassCard key={key} className="p-6">
                  <p className="text-label text-sage/60 mb-2">
                    {key === 'avgOrder' ? 'Avg. Order' : key.charAt(0).toUpperCase() + key.slice(1)}
                  </p>
                  <p className="text-2xl font-serif text-dark">{value}</p>
                </GlassCard>
              ))}
            </div>

            {/* Revenue Chart Placeholder */}
            <GlassCard className="p-6 mb-8">
              <h3 className="heading-card text-dark mb-6">Revenue Overview</h3>
              <div className="h-48 flex items-end gap-2">
                {[65, 45, 78, 52, 88, 72, 95, 68, 82, 58, 90, 75].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 bg-gradient-to-t from-sage/30 to-sage/10 rounded-t-md"
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                  <span key={m} className="text-[9px] text-dark/30">{m}</span>
                ))}
              </div>
            </GlassCard>

            {/* Recent Orders */}
            <GlassCard className="p-6">
              <h3 className="heading-card text-dark mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-dark/5">
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Order</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Customer</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Total</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Status</th>
                      <th className="text-left text-label text-dark/40 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRecentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-dark/3">
                        <td className="py-3 pr-4 text-sm font-medium text-dark">{order.id}</td>
                        <td className="py-3 pr-4 text-sm text-dark/60">{order.customer}</td>
                        <td className="py-3 pr-4 text-sm text-dark">{order.total}</td>
                        <td className="py-3 pr-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] tracking-wider uppercase ${
                            order.status === 'Delivered' ? 'bg-sage/10 text-sage' :
                            order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                            'bg-amber-50 text-amber-600'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 text-sm text-dark/40">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Products */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-dark/5">
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Product</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Category</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Price</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Rating</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Stock</th>
                      <th className="text-left text-label text-dark/40 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-dark/3">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-b from-chrome to-silver/30 shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-dark">{product.name}</p>
                              <p className="text-[10px] text-dark/40">{product.tagline}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-sm text-dark/60 capitalize">{product.category}</td>
                        <td className="py-3 pr-4 text-sm text-dark">${product.price}</td>
                        <td className="py-3 pr-4 text-sm text-sage">{product.rating}</td>
                        <td className="py-3 pr-4">
                          <span className="px-2 py-1 rounded-full bg-sage/10 text-sage text-[10px] tracking-wider uppercase">
                            In Stock
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="text-xs text-dark/40 hover:text-dark transition-colors cursor-pointer">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-dark/5">
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Order ID</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Customer</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Total</th>
                      <th className="text-left text-label text-dark/40 py-3 pr-4">Status</th>
                      <th className="text-left text-label text-dark/40 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...mockRecentOrders, ...mockRecentOrders].map((order, i) => (
                      <tr key={`${order.id}-${i}`} className="border-b border-dark/3">
                        <td className="py-3 pr-4 text-sm font-medium text-dark">{order.id}</td>
                        <td className="py-3 pr-4 text-sm text-dark/60">{order.customer}</td>
                        <td className="py-3 pr-4 text-sm text-dark">{order.total}</td>
                        <td className="py-3 pr-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] tracking-wider uppercase ${
                            order.status === 'Delivered' ? 'bg-sage/10 text-sage' :
                            order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                            'bg-amber-50 text-amber-600'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 text-sm text-dark/40">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Total Customers</p>
                <p className="text-2xl font-serif text-dark">2,847</p>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Privé Members</p>
                <p className="text-2xl font-serif text-dark">486</p>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Retention Rate</p>
                <p className="text-2xl font-serif text-dark">94%</p>
              </GlassCard>
            </div>
            <GlassCard className="p-8 text-center">
              <p className="text-dark/40">Customer management coming soon.</p>
            </GlassCard>
          </motion.div>
        )}

        {/* Analytics */}
        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-6">
                <h3 className="heading-card text-dark mb-4">Top Products</h3>
                <div className="space-y-3">
                  {products.slice(0, 5).map((p, i) => (
                    <div key={p.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-dark/30 w-4">{i + 1}</span>
                        <span className="text-sm text-dark">{p.name}</span>
                      </div>
                      <span className="text-sm text-sage">{p.reviewCount} sales</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <h3 className="heading-card text-dark mb-4">Traffic Sources</h3>
                <div className="space-y-3">
                  {[
                    { source: 'Organic Search', pct: '42%' },
                    { source: 'Social Media', pct: '28%' },
                    { source: 'Direct', pct: '18%' },
                    { source: 'Email', pct: '8%' },
                    { source: 'Referral', pct: '4%' },
                  ].map((item) => (
                    <div key={item.source} className="flex items-center justify-between">
                      <span className="text-sm text-dark">{item.source}</span>
                      <span className="text-sm text-sage">{item.pct}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
