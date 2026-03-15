"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export default function ContactPage() {
  const { register, handleSubmit, reset } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Implement Firestore integration later
    console.log(data);
    alert("Message sent successfully!");
    reset();
  };

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 uppercase tracking-wider">
            Get in <span className="text-accent underline decoration-accent underline-offset-8">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Have questions? Ready to start? Drop us a line or visit us directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
          >
            <div className="space-y-8 mb-12">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas text-white tracking-widest mb-2">Location</h3>
                  <p className="text-gray-400 leading-relaxed">
                    AP Complex, Cross, next to Kanti Sweet<br />
                    Chikka Bommasandra, Yelahanka New Town<br />
                    Bengaluru, Karnataka 560064
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas text-white tracking-widest mb-2">Phone</h3>
                  <p className="text-gray-400">06364337668</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas text-white tracking-widest mb-2">WhatsApp</h3>
                  <a href="https://wa.me/9106364337668" target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    Chat with us instantly
                  </a>
                </div>
              </div>
            </div>

            {/* Map Embed Placeholder */}
            <div className="w-full h-[300px] bg-secondary rounded-2xl overflow-hidden border border-white/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.92723381617!2d77.56475755!3d13.1002345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1867c26c89df%3A0xe542ec26dc6a0de3!2sBig%20Biceps%20Gym!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="bg-secondary p-8 md:p-10 rounded-2xl border border-white/5"
          >
            <h2 className="text-3xl font-bebas text-white mb-8 tracking-widest">Send a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  {...register("name", { required: true })}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email"
                  {...register("email", { required: true })}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  {...register("message", { required: true })}
                  rows={5}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
