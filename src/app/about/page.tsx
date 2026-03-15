"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const achievements = [
    { year: "2015", title: "Gym Founded", desc: "Started as a small local gym in Bengaluru." },
    { year: "2018", title: "Expanded Facility", desc: "Moved to a 10,000 sq ft premium space." },
    { year: "2021", title: "Best Gym Award", desc: "Voted top fitness center in Karnataka." },
    { year: "2024", title: "Elite Programs", desc: "Launched specialized CrossFit and pro level strength programs." },
  ];

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Our <span className="text-accent underline decoration-accent underline-offset-8">Legacy</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Big Biceps isn&apos;t just a place to work out. It&apos;s a community built on grit, discipline, and the relentless pursuit of greatness.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-secondary p-10 rounded-2xl border border-white/5"
          >
            <h2 className="text-3xl font-bebas text-white mb-4 tracking-widest">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              To provide the definitive fitness experience in Bengaluru through world-class equipment, elite coaching, and an environment that demands your absolute best.
            </p>
            <ul className="space-y-3">
              {["Empower individuals", "Foster community", "Deliver results"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-accent" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-accent p-10 rounded-2xl"
          >
            <h2 className="text-3xl font-bebas text-white mb-4 tracking-widest">Our Vision</h2>
            <p className="text-white/90 leading-relaxed">
              We envision a city where fitness is not a chore, but an integral part of an active, powerful lifestyle. Big Biceps aims to be the standard-bearer for physical transformation in India, expanding our culture of intense, proven training methods.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bebas text-white mb-12 text-center tracking-widest">The Journey</h2>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
            {achievements.map((item, index) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/50 bg-secondary group-hover:bg-accent group-hover:border-accent text-white font-bebas transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                  <span className="hidden"></span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-secondary border border-white/5 hover:border-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bebas text-2xl text-white tracking-widest">{item.title}</h3>
                    <span className="text-accent font-bebas text-xl">{item.year}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
