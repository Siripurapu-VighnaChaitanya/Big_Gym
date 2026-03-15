"use client";

import { motion } from "framer-motion";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Premium <span className="text-accent underline decoration-accent underline-offset-8">Programs</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Choose your battlefield. Each program is meticulously designed to push your limits and guarantee results.
          </p>
        </motion.div>

        {/* Reuse the ServicesSection component from Home */}
        <div className="-mt-20">
          <ServicesSection />
        </div>

        <div className="mt-16 text-center">
          <div className="bg-secondary p-12 rounded-2xl border border-white/5 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bebas text-white mb-4 tracking-widest">Not sure where to start?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Book a free consultation with one of our elite trainers. We&apos;ll assess your fitness level, discuss your goals, and outline a path to success.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
