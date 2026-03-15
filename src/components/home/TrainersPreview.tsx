"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const initialTrainers = [
  { name: "Vikram Singh", role: "Head Coach", image: "/Screenshot 2026-03-15 144827.png" },
  { name: "Anjali Sharma", role: "CrossFit Expert", image: "/Screenshot 2026-03-15 144837.png" },
  { name: "Rahul Kumar", role: "Strength & Conditioning", image: "/Screenshot 2026-03-15 144852.png" },
];

export function TrainersPreview() {
  return (
    <section className="py-32 bg-secondary border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bebas text-white mb-4">
              <span className="text-accent underline decoration-accent underline-offset-8">Meet</span> The Elite
            </h2>
            <p className="text-gray-400 max-w-xl">
              Our certified trainers bring decades of combined experience. They don&apos;t just guide you; they push you to achieve what you thought was impossible.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button asChild variant="outline">
              <Link href="/trainers" className="flex items-center gap-2">
                View All Trainers <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialTrainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-3xl font-bebas text-white tracking-widest">{trainer.name}</h3>
                <p className="text-accent font-medium mt-1">{trainer.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
