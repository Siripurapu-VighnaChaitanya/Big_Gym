"use client";

import { motion } from "framer-motion";
import { Users, Camera, Tag, FileText } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const stats = [
    { title: "Active Trainers", count: 8, icon: Users, color: "text-blue-500", href: "/admin/trainers" },
    { title: "Gallery Photos", count: 24, icon: Camera, color: "text-purple-500", href: "/admin/gallery" },
    { title: "Pricing Plans", count: 3, icon: Tag, color: "text-green-500", href: "/admin/pricing" },
    { title: "Blog Posts", count: 12, icon: FileText, color: "text-accent", href: "/admin/blog" },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bebas text-white tracking-widest mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <Link href={stat.href} key={i}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary p-6 rounded-2xl border border-white/5 hover:border-accent/50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
              </div>
              <h2 className="text-4xl font-bebas text-white mb-1">{stat.count}</h2>
              <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="bg-secondary p-8 rounded-2xl border border-white/5">
        <h2 className="text-2xl font-bebas text-white tracking-widest mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { msg: "New member 'John Doe' registered.", time: "2 hours ago" },
            { msg: "Gallery updated with 3 new photos.", time: "5 hours ago" },
            { msg: "New blog post '10 Essential CrossFit Movements' published.", time: "1 day ago" },
          ].map((activity, i) => (
            <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
              <p className="text-gray-300 text-sm">{activity.msg}</p>
              <span className="text-xs text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
