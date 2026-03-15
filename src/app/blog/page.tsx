"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firestore";
import Link from "next/link";
import { CalendarDays, User, ArrowRight } from "lucide-react";

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  createdAt: number;
};

const fallbackBlogs: BlogPost[] = [
  { 
    id: "1", 
    title: "10 Essential CrossFit Movements for Beginners", 
    excerpt: "Master these fundamental movements before adding weight to drastically reduce your risk of injury while maximizing power output.",
    content: "Full content here...",
    coverImage: "/Screenshot 2026-03-15 144701.png",
    author: "Anjali Sharma",
    createdAt: Date.now() - 86400000 * 2
  },
  { 
    id: "2", 
    title: "The Ultimate Guide to Pre-Workout Nutrition", 
    excerpt: "What you eat before you train determines your performance. Discover the science behind timing your carbs and proteins.",
    content: "Full content here...",
    coverImage: "/Screenshot 2026-03-15 144852.png",
    author: "Rahul Kumar",
    createdAt: Date.now() - 86400000 * 5
  },
  { 
    id: "3", 
    title: "Breaking Plateaus: When to Change Your Routine", 
    excerpt: "Stuck at the same bench press max for months? It might be time to shock the system. Here's how to periodize your training.",
    content: "Full content here...",
    coverImage: "/Screenshot 2026-03-15 144827.png",
    author: "Vikram Singh",
    createdAt: Date.now() - 86400000 * 10
  },
];

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const fetchedBlogs = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as BlogPost[];
          setBlogs(fetchedBlogs);
        } else {
          setBlogs(fallbackBlogs);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogs(fallbackBlogs);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Iron <span className="text-accent underline decoration-accent underline-offset-8">Intel</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Insights, training tips, and raw truth from our elite coaches.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, i) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-secondary rounded-2xl overflow-hidden border border-white/5 group hover:border-accent/50 transition-colors flex flex-col h-full"
              >
                <Link href={`/blog/${blog.id}`} className="block relative h-60 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={blog.coverImage} 
                    alt={blog.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                </Link>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-6 text-xs text-gray-500 mb-4 uppercase tracking-widest font-medium">
                    <span className="flex items-center gap-2"><CalendarDays size={14} /> {new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span className="flex items-center gap-2"><User size={14} /> {blog.author}</span>
                  </div>
                  <Link href={`/blog/${blog.id}`}>
                    <h2 className="text-2xl font-bebas text-white tracking-widest mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {blog.title}
                    </h2>
                  </Link>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                    {blog.excerpt}
                  </p>
                  <Link href={`/blog/${blog.id}`} className="text-accent text-sm font-medium uppercase tracking-widest flex items-center gap-2 mt-auto hover:text-white transition-colors">
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
