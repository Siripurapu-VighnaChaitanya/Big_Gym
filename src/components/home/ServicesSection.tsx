"use client";

import { motion } from "framer-motion";
import { Dumbbell, Activity, HeartPulse, Flame, Trophy, Apple } from "lucide-react";

const services = [
  { icon: Dumbbell, title: "Strength Training", desc: "Build muscle and forge raw power with elite free weights and resistance machines." },
  { icon: Activity, title: "CrossFit", desc: "High-intensity functional movements designed to push your endurance to the max." },
  { icon: HeartPulse, title: "Cardio Training", desc: "State-of-the-art treadmills, ellipticals, and rowers to keep your heart healthy." },
  { icon: Flame, title: "Weight Loss", desc: "Scientifically backed programs tailored to help you shed fat and retain muscle." },
  { icon: Trophy, title: "Personal Training", desc: "1-on-1 coaching with industry professionals to guarantee your success." },
  { icon: Apple, title: "Nutrition", desc: "Customized meal plans and dietary guidance to fuel your body the right way." },
];

export function ServicesSection() {
  return (
    <section className="py-32 bg-background relative z-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bebas text-white mb-4"
          >
            <span className="text-accent underline decoration-accent underline-offset-8">Our</span> Arsenal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Everything you need to sculpt the perfect physique. No gimmicks, just results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group p-8 rounded-2xl bg-secondary border border-white/5 hover:border-accent/50 transition-colors"
            >
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-300">
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bebas text-white tracking-widest mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
