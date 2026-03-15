"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firestore";
import { Instagram, Twitter } from "lucide-react";

type Trainer = {
  id: string;
  name: string;
  experience: string;
  specialization: string;
  photoUrl: string;
  instagram?: string;
};

const fallbackTrainers: Trainer[] = [
  { id: "1", name: "Vikram Singh", experience: "10 Years", specialization: "Strength & Powerlifting", photoUrl: "/Screenshot 2026-03-15 144827.png" },
  { id: "2", name: "Anjali Sharma", experience: "8 Years", specialization: "CrossFit & Mobility", photoUrl: "/Screenshot 2026-03-15 144837.png" },
  { id: "3", name: "Rahul Kumar", experience: "6 Years", specialization: "Bodybuilding & Nutrition", photoUrl: "/Screenshot 2026-03-15 144852.png" },
];

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrainers() {
      try {
        const querySnapshot = await getDocs(collection(db, "trainers"));
        if (!querySnapshot.empty) {
          const fetchedTrainers = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Trainer[];
          setTrainers(fetchedTrainers);
        } else {
          setTrainers(fallbackTrainers);
        }
      } catch (error) {
        console.error("Error fetching trainers:", error);
        setTrainers(fallbackTrainers);
      } finally {
        setLoading(false);
      }
    }
    fetchTrainers();
  }, []);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Meet the <span className="text-accent underline decoration-accent underline-offset-8">Elite</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Our trainers are industry leaders. They have the knowledge, experience, and ruthlessness required to help you achieve your ultimate form.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-secondary rounded-2xl overflow-hidden border border-white/5 hover:border-accent/50 transition-colors"
              >
                <div className="relative h-96 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={trainer.photoUrl} 
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                      <h3 className="text-3xl font-bebas text-white tracking-widest">{trainer.name}</h3>
                      <p className="text-accent font-medium mt-1 uppercase text-sm">{trainer.specialization}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-secondary">
                  <div className="mb-4">
                    <span className="text-gray-500 text-sm uppercase tracking-wider">Experience</span>
                    <p className="text-white text-lg font-medium">{trainer.experience}</p>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-white/5">
                    <a href={trainer.instagram || "#"} className="text-gray-400 hover:text-accent transition-colors">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                      <Twitter size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
