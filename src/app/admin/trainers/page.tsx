"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firestore";
import { Button } from "@/components/ui/Button";
import { Plus, Trash2 } from "lucide-react";
import { FirebaseError } from "firebase/app";

type Trainer = {
  id: string;
  name: string;
  experience: string;
  specialization: string;
};

export default function AdminTrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New trainer form
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [specialization, setSpecialization] = useState("");

  const fetchTrainers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "trainers"));
      const fetched = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Trainer[];
      setTrainers(fetched);
    } catch (error) {
      console.error("Error fetching trainers", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !experience || !specialization) return;
    try {
      await addDoc(collection(db, "trainers"), {
        name,
        experience,
        specialization,
        photoUrl: "/Screenshot 2026-03-15 144827.png" // default placeholder
      });
      setName("");
      setExperience("");
      setSpecialization("");
      fetchTrainers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "trainers", id));
      fetchTrainers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bebas text-white tracking-widest mb-8 uppercase">Manage Trainers</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
             <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-accent"></div>
          ) : trainers.length === 0 ? (
             <p className="text-gray-400">No trainers found. Add one below.</p>
          ) : (
            trainers.map((t) => (
              <div key={t.id} className="bg-secondary p-5 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bebas text-white tracking-widest">{t.name}</h3>
                  <div className="text-sm text-gray-400 mt-1">
                    {t.specialization} &bull; {t.experience}
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(t.id)}
                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        <div>
          <div className="bg-secondary p-6 rounded-2xl border border-white/5 sticky top-10">
            <h2 className="text-xl font-bebas text-white tracking-widest mb-6">Add New Trainer</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Name</label>
                <input 
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-accent outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Experience (e.g. 5 Years)</label>
                <input 
                  value={experience} onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-accent outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Specialization</label>
                <input 
                  value={specialization} onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-accent outline-none"
                  required
                />
              </div>
              <Button type="submit" className="w-full flex gap-2"><Plus size={18}/> Add Trainer</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
