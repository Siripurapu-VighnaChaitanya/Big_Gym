"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firestore";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

type Plan = {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  isPopular: boolean;
};

const fallbackPlans: Plan[] = [
  { id: "1", name: "Monthly Pass", price: 2999, duration: "Per Month", features: ["Full Gym Access", "Free Group Classes", "Locker Room Access"], isPopular: false },
  { id: "2", name: "Pro Quarterly", price: 7999, duration: "3 Months", features: ["Full Gym Access", "Unlimited Classes", "1 PT Session", "Diet Consultation"], isPopular: true },
  { id: "3", name: "Annual Elite", price: 24999, duration: "1 Year", features: ["24/7 Priority Access", "5 PT Sessions", "Advanced Diet Plan", "Guest Pass"], isPopular: false },
];

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlans() {
      try {
        const q = query(collection(db, "pricing"), orderBy("price", "asc"));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const fetchedPlans = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Plan[];
          setPlans(fetchedPlans);
        } else {
          setPlans(fallbackPlans);
        }
      } catch (error) {
        console.error("Error fetching pricing:", error);
        setPlans(fallbackPlans);
      } finally {
        setLoading(false);
      }
    }
    fetchPlans();
  }, []);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Membership <span className="text-accent underline decoration-accent underline-offset-8">Plans</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            No hidden fees. No compromises. Just straightforward memberships designed for serious athletes.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl p-8 bg-secondary border ${plan.isPopular ? 'border-accent shadow-2xl shadow-accent/20 md:scale-105 z-10' : 'border-white/5'}`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white font-bebas px-4 py-1 rounded-full tracking-widest text-sm">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bebas text-white tracking-widest mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bebas text-white">₹{plan.price}</span>
                  <span className="text-gray-400">/{plan.duration}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={18} />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button asChild className="w-full" variant={plan.isPopular ? "default" : "outline"}>
                  <Link href="/register">Select Plan</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
