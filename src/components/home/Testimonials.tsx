"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Quote } from "lucide-react";

const testimonials = [
  { text: "Big Biceps transformed my approach to fitness. The trainers are relentless but incredibly supportive. I lost 15kg in 4 months.", author: "Karthik R.", achievement: "-15kg Weight Loss" },
  { text: "The crossfit community here is unmatched. It's grimy, it's tough, and it's exactly what I needed to break my plateau.", author: "Sneha P.", achievement: "CrossFit Competitor" },
  { text: "Premium equipment. Zero excuses. If you want to put on serious muscle, this is the only gym in Bengaluru you should consider.", author: "Arjun M.", achievement: "+8kg Muscle Mass" },
];

export function Testimonials() {
  return (
    <section className="py-32 bg-background relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bebas text-white mb-4">
            <span className="text-accent underline decoration-accent underline-offset-8">Iron</span> Proof
          </h2>
          <p className="text-gray-400">Real members. Real sweat. Real results.</p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-16 testimonial-swiper"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="bg-secondary/50 border border-white/5 backdrop-blur-sm p-10 rounded-2xl max-w-3xl mx-auto relative">
                  <Quote className="absolute top-6 left-6 text-accent/20" size={60} />
                  <p className="text-xl md:text-2xl text-gray-200 italic relative z-10 mb-8 leading-relaxed">
                    &quot;{t.text}&quot;
                  </p>
                  <div>
                    <h4 className="text-white font-bebas text-2xl tracking-widest">{t.author}</h4>
                    <span className="text-accent text-sm font-medium">{t.achievement}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
      
      <style>{`
        .testimonial-swiper .swiper-pagination-bullet { background: #fff; opacity: 0.3; }
        .testimonial-swiper .swiper-pagination-bullet-active { background: #ff3c00; opacity: 1; }
      `}</style>
    </section>
  );
}
