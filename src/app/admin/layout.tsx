"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/auth";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Camera, Tag, FileText, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Basic auth protection
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // In a real app we might check for specific custom claims like `admin: true`
        router.push("/login");
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-accent"></div>
      </div>
    );
  }

  const menu = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Trainers", href: "/admin/trainers", icon: Users },
    { name: "Gallery", href: "/admin/gallery", icon: Camera },
    { name: "Pricing", href: "/admin/pricing", icon: Tag },
    { name: "Blog", href: "/admin/blog", icon: FileText },
  ];

  return (
    <div className="flex min-h-screen bg-background pt-24">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary border-r border-white/5 fixed h-full z-10 pt-8 pb-32">
        <div className="px-6 mb-10">
          <h2 className="text-2xl font-bebas text-white tracking-widest uppercase">Admin Panel</h2>
          <p className="text-gray-500 text-sm mt-1">Manage Gym Content</p>
        </div>
        <nav className="space-y-2 px-4">
          {menu.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-medium"
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-32 left-0 w-full px-4 border-t border-white/5 pt-4">
          <button 
            onClick={() => auth.signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors font-medium"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 min-h-screen pb-32">
        {children}
      </main>
    </div>
  );
}
