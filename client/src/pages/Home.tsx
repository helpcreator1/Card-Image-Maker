import { Download } from "lucide-react";

// Import the generated blank template image
import templateImage from "../assets/images/blank-glass-template.png";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white p-6 md:p-12 flex flex-col items-center justify-center font-sans">
      <div className="max-w-2xl w-full text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Your Blank Template
        </h1>
        <p className="text-lg text-neutral-400">
          Here is the clean, pre-rendered template exactly like your reference image. The frosted glass card is completely blank so you can take this straight into Canva to add your own logo and text.
        </p>
      </div>

      <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 mb-8 bg-black flex items-center justify-center">
        <img 
          src={templateImage} 
          alt="Blank Glass Card Template" 
          className="w-full h-full object-cover"
        />
      </div>

      <a 
        href={templateImage} 
        download="glass-card-template.png"
        className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-200 transition-transform hover:scale-105 active:scale-95"
      >
        <Download size={22} />
        Download Template for Canva
      </a>
    </div>
  );
}
