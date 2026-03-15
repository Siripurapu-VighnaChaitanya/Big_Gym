"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="py-32 bg-secondary border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bebas text-white mb-6">
              <span className="text-accent underline decoration-accent underline-offset-8">Forge</span> Your Legacy
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Big Biceps isn&apos;t just a gym; it&apos;s a sanctuary for the dedicated. Located in the heart of Bengaluru, we offer a cinematic fitness experience featuring elite equipment, specialized coaching, and a community built on raw determination.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether you&apos;re a beginner taking your first step or a seasoned athlete chasing the next milestone, our ecosystem is designed to push you beyond typical limits.
            </p>
            <Button asChild size="lg">
              <Link href="/about" className="flex items-center gap-2">
                Discover Our Story <ArrowRight size={20} />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-2xl overflow-hidden group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/Screenshot 2026-03-15 144701.png" 
              alt="Gym Environment" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-10 left-10">
              <div className="text-white text-3xl font-bebas">Elite Equipment</div>
              <div className="text-accent font-medium uppercase tracking-widest text-sm mt-2">No Compromises</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
