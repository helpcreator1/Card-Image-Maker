import { motion } from "framer-motion";
import { Download, Shield } from "lucide-react";

// Import the generated images
import abstractBlob from "../assets/images/abstract-blob-1.png";
import glassCardBlob from "../assets/images/glass-card-blob.png";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white p-6 md:p-12 overflow-x-hidden font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Glassmorphism & 3D Abstract Assets
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            I've generated assets similar to the style you requested. You can either use a fully pre-rendered image, or use the 3D background with a CSS-based glass card for interactive web designs.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          
          {/* Option 1: CSS Glassmorphism on Abstract Background */}
          <div className="flex flex-col items-center">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold mb-2">Option 1: CSS Glass Card</h2>
              <p className="text-sm text-neutral-400">Better for websites. The background is a static image, and the card is built with HTML/CSS so you can add real interactive buttons or text.</p>
            </div>
            
            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl group flex items-center justify-center">
              {/* Background Image */}
              <img 
                src={abstractBlob} 
                alt="3D Iridescent Blob" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* CSS Glass Card Overlay */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="relative z-10 w-3/4 aspect-[1.58/1] rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] flex items-center justify-center p-6 group-hover:-translate-y-2 group-hover:rotate-2 transition-transform duration-500"
              >
                {/* Simulated Logo/Content like Surfshark */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.5)] flex items-center justify-center">
                    <Shield size={32} className="text-white fill-white" />
                  </div>
                  <span className="font-bold tracking-wide text-xl">SecureVPN</span>
                </div>

                {/* Subtle card highlights */}
                <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
              </motion.div>
            </div>

            <a 
              href={abstractBlob} 
              download="abstract-background.png"
              className="mt-8 flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors"
            >
              <Download size={18} />
              Download Background
            </a>
          </div>


          {/* Option 2: Pre-rendered AI Image */}
          <div className="flex flex-col items-center">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold mb-2">Option 2: Pre-rendered Image</h2>
              <p className="text-sm text-neutral-400">The entire composition (card + background) was generated together by AI. Good if you just need a flat image without interactive text.</p>
            </div>

            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={glassCardBlob} 
                alt="AI Generated Glass Card over Blob" 
                className="w-full h-full object-cover"
              />
            </div>

            <a 
              href={glassCardBlob} 
              download="glass-card-render.png"
              className="mt-8 flex items-center gap-2 bg-neutral-800 text-white px-6 py-3 rounded-full font-medium hover:bg-neutral-700 transition-colors"
            >
              <Download size={18} />
              Download Full Image
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
