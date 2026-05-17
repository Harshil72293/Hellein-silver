'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import Link from 'next/link';

type Tab = 'overview' | 'orders' | 'wishlist' | 'routines' | 'membership';

const mockOrders = [
  { id: 'HS-2024-001', date: '2024-12-15', status: 'Delivered', total: 480, items: 2 },
  { id: 'HS-2024-002', date: '2024-11-28', status: 'Delivered', total: 285, items: 1 },
  { id: 'HS-2024-003', date: '2024-11-10', status: 'Delivered', total: 690, items: 3 },
];

const mockWishlist = [
  { name: 'Neural Night Mask', price: 265, category: 'Masks' },
  { name: 'Quantum Retinal Elixir', price: 345, category: 'Serums' },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'routines', label: 'Routines' },
    { id: 'membership', label: 'Membership' },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-main">
        <FadeIn>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center">
              <span className="text-xl font-serif text-sage">HS</span>
            </div>
            <div>
              <h1 className="text-2xl font-serif text-dark">Welcome Back</h1>
              <p className="text-sm text-dark/40">Member since 2024</p>
            </div>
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

        {/* Overview */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Total Orders</p>
                <p className="text-3xl font-serif text-dark">12</p>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Membership</p>
                <p className="text-3xl font-serif text-dark">Privé</p>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-label text-sage/60 mb-2">Skin Score</p>
                <p className="text-3xl font-serif text-dark">87</p>
              </GlassCard>
            </div>

            <GlassCard className="p-6 mb-6">
              <h3 className="heading-card text-dark mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Link href="/shop" className="p-4 rounded-xl bg-white/30 text-center hover:bg-white/50 transition-colors">
                  <p className="text-sm text-dark/70">Shop</p>
                </Link>
                <Link href="/ai-diagnostics" className="p-4 rounded-xl bg-white/30 text-center hover:bg-white/50 transition-colors">
                  <p className="text-sm text-dark/70">AI Analysis</p>
                </Link>
                <Link href="/membership" className="p-4 rounded-xl bg-white/30 text-center hover:bg-white/50 transition-colors">
                  <p className="text-sm text-dark/70">Membership</p>
                </Link>
                <Link href="/science" className="p-4 rounded-xl bg-white/30 text-center hover:bg-white/50 transition-colors">
                  <p className="text-sm text-dark/70">Science</p>
                </Link>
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
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <GlassCard key={order.id} className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-dark">{order.id}</p>
                      <p className="text-xs text-dark/40 mt-1">{order.date} · {order.items} items</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="px-3 py-1 rounded-full bg-sage/10 text-sage text-xs tracking-wider">
                        {order.status}
                      </span>
                      <span className="font-medium text-dark">${order.total}</span>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}

        {/* Wishlist */}
        {activeTab === 'wishlist' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-4">
              {mockWishlist.map((item) => (
                <GlassCard key={item.name} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-b from-chrome to-silver/30 flex items-center justify-center">
                        <div className="w-6 h-10 bg-gradient-to-b from-dark/10 to-dark/5 rounded" />
                      </div>
                      <div>
                        <p className="font-medium text-dark">{item.name}</p>
                        <p className="text-xs text-dark/40 mt-1">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-dark">${item.price}</span>
                      <GlassButton variant="primary" size="sm">Add to Bag</GlassButton>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}

        {/* Routines */}
        {activeTab === 'routines' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard className="p-8 text-center">
              <p className="text-dark/40 mb-4">No saved routines yet.</p>
              <GlassButton variant="primary" href="/ai-diagnostics">
                Get Your AI Routine
              </GlassButton>
            </GlassCard>
          </motion.div>
        )}

        {/* Membership */}
        {activeTab === 'membership' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard variant="strong" className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-label text-sage mb-2">Current Plan</p>
                  <h3 className="text-2xl font-serif text-dark">Privé Member</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-sage/10 text-sage text-xs tracking-wider">Active</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-white/30 text-center">
                  <p className="text-lg font-serif text-dark">25%</p>
                  <p className="text-xs text-dark/40">Discount</p>
                </div>
                <div className="p-4 rounded-xl bg-white/30 text-center">
                  <p className="text-lg font-serif text-dark">VIP</p>
                  <p className="text-xs text-dark/40">Early Access</p>
                </div>
                <div className="p-4 rounded-xl bg-white/30 text-center">
                  <p className="text-lg font-serif text-dark">Free</p>
                  <p className="text-xs text-dark/40">AI Consults</p>
                </div>
              </div>
              <GlassButton variant="outline" size="sm" href="/membership">
                Manage Membership
              </GlassButton>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
