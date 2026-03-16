"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Activity, X } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler
);

export default function BMICalculatorPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!height || !weight) return;
    
    // Height in cm to m
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    
    const bmiValue = w / (h * h);
    setBmi(parseFloat(bmiValue.toFixed(1)));
    
    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setCategory("Normal Weight");
    else if (bmiValue >= 25 && bmiValue < 29.9) setCategory("Overweight");
    else setCategory("Obese");
  };

  // Chart data setup mapping BMI zones visually
  const chartData = {
    labels: ['15', '18.5', '24.9', '30', '40'],
    datasets: [
      {
        label: 'BMI Zones',
        data: [15, 18.5, 24.9, 30, 40],
        borderColor: '#efd34e',
        backgroundColor: 'rgba(239, 211, 78, 0.2)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      y: { display: false },
      x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#888' } }
    }
  };

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            BMI <span className="text-accent underline decoration-accent underline-offset-8">Calculator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Calculate your Body Mass Index (BMI) to determine your weight category and start your transformation journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-secondary p-8 rounded-2xl border border-white/5"
          >
            <h2 className="text-3xl font-bebas text-white mb-6 tracking-widest flex items-center gap-3">
              <Activity className="text-accent" /> Check Your Stats
            </h2>
            <form onSubmit={calculateBMI} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Height (cm)</label>
                <input 
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent"
                  placeholder="e.g. 175"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Weight (kg)</label>
                <input 
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent"
                  placeholder="e.g. 70"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Calculate Now
              </Button>
            </form>
          </motion.div>

          {/* Results Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full"
          >
            {bmi !== null ? (
              <AnimatePresence mode="wait">
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-accent p-8 rounded-2xl h-full flex flex-col justify-center"
                >
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bebas text-white tracking-widest">Your Result</h3>
                    <button onClick={() => setBmi(null)} className="text-white/70 hover:text-white">
                      <X size={24} />
                    </button>
                  </div>
                  
                  <div className="text-center mb-8">
                    <div className="text-7xl font-bebas text-white mb-2">{bmi}</div>
                    <div className="text-xl text-white/90 font-medium uppercase tracking-wider">{category}</div>
                  </div>

                  <div className="bg-black/20 rounded-xl p-4 mb-6">
                    <div className="flex justify-between text-sm text-white/80 mb-2">
                      <span>Underweight</span>
                      <span>&lt; 18.5</span>
                    </div>
                    <div className="flex justify-between text-sm text-white/80 mb-2 font-bold">
                      <span>Normal</span>
                      <span>18.5 - 24.9</span>
                    </div>
                    <div className="flex justify-between text-sm text-white/80 mb-2">
                      <span>Overweight</span>
                      <span>25 - 29.9</span>
                    </div>
                    <div className="flex justify-between text-sm text-white/80">
                      <span>Obese</span>
                      <span>&ge; 30</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="bg-secondary p-8 rounded-2xl border border-white/5 h-full flex flex-col">
                <h3 className="text-2xl font-bebas text-white tracking-widest mb-6">BMI Zones</h3>
                <div className="flex-1 flex items-center justify-center">
                  <Line data={chartData} options={chartOptions} />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
