"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firestore";
import { X, ZoomIn } from "lucide-react";

type GalleryItem = {
  id: string;
  url: string;
  title: string;
  createdAt: number;
};

const fallbackGallery: GalleryItem[] = [
  { id: "1", url: "/Screenshot 2026-03-15 144701.png", title: "Free Weights", createdAt: 1 },
  { id: "2", url: "/Screenshot 2026-03-15 144721.png", title: "Squat Racks", createdAt: 2 },
  { id: "3", url: "/Screenshot 2026-03-15 144749.png", title: "Dumbbells", createdAt: 3 },
  { id: "4", url: "/Screenshot 2026-03-15 144805.png", title: "Treadmills", createdAt: 4 },
  { id: "5", url: "/Screenshot 2026-03-15 144816.png", title: "Indoor Track", createdAt: 5 },
  { id: "6", url: "/Screenshot 2026-03-15 144902.png", title: "Functional Area", createdAt: 6 },
  { id: "7", url: "/Screenshot 2026-03-15 144916.png", title: "Punching Bags", createdAt: 7 },
  { id: "8", url: "/Screenshot 2026-03-15 144929.png", title: "Powerlifting Setup", createdAt: 8 },
];

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxImg, setLightboxImg] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const fetchedImages = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as GalleryItem[];
          setImages(fetchedImages);
        } else {
          setImages(fallbackGallery);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
        setImages(fallbackGallery);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Iron <span className="text-accent underline decoration-accent underline-offset-8">Gallery</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Glimpses of the battlefield.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-accent"></div>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => setLightboxImg(img)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="text-white w-12 h-12" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <span className="bg-black/80 text-white font-bebas tracking-widest px-4 py-2 rounded-lg backdrop-blur-sm">
                    {img.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightboxImg(null); }}
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={lightboxImg.url} 
                alt={lightboxImg.title}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 text-white font-bebas tracking-widest px-6 py-3 rounded-xl backdrop-blur-sm text-xl border border-white/10">
                {lightboxImg.title}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
