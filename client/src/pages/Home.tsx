import { useState, useRef } from "react";
import { Download, Upload, Image as ImageIcon } from "lucide-react";
import { toPng } from "html-to-image";

// Using the exact image the user uploaded
import originalImage from "@assets/{3EDB2E35-FA94-4C19-AA18-6D3D55B6B6DD}_1772257305054.png";

export default function Home() {
  const [badge, setBadge] = useState("HOT");
  const [subtitle, setSubtitle] = useState("Trusted and\\nReliable");
  const [title, setTitle] = useState("Surfshark VPN\\nAccount");
  const [brand, setBrand] = useState("Ninjagamers");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      // html-to-image handles CSS and modern features much better than html2canvas
      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 2, 
        skipFonts: true, // prevents font loading CORS issues
      });
      
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "custom-product-card.png";
      link.click();
    } catch (error) {
      console.error("Error saving image:", error);
      alert("There was an issue generating the image. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white p-6 flex flex-col lg:flex-row gap-8 items-center justify-center font-sans">
      
      {/* Editor Controls */}
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl flex flex-col">
        <h1 className="text-2xl font-bold mb-2">Card Editor</h1>
        <p className="text-sm text-neutral-400 mb-6">
          Customize your text and logo below. The glass layer hides the original text.
        </p>

        <div className="space-y-4 flex-grow">
          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Badge Text</label>
            <input 
              type="text" 
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Subtitle</label>
            <textarea 
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              rows={2}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Main Title</label>
            <textarea 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              rows={2}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Brand Name (Bottom Right)</label>
            <input 
              type="text" 
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">Custom Logo</label>
            <label className="flex items-center justify-center gap-2 w-full bg-neutral-800 border border-neutral-700 border-dashed rounded-lg px-3 py-4 text-sm cursor-pointer hover:bg-neutral-700 transition-colors">
              <Upload size={16} />
              <span>Upload new logo</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
            </label>
          </div>
        </div>

        {/* Download Button */}
        <div className="pt-6 mt-4 border-t border-neutral-800">
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={20} />
            {isDownloading ? "Generating Image..." : "Download Final Image"}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative w-full max-w-lg aspect-square flex-shrink-0 flex items-center justify-center bg-black rounded-3xl p-4 shadow-2xl">
        {/* We attach the ref to this inner container so html-to-image captures just the card */}
        <div 
          ref={cardRef}
          className="relative w-full h-full rounded-[1.5rem] overflow-hidden"
        >
          {/* Background image explicitly as an img tag rather than background-image for better rendering */}
          <img 
            src={originalImage} 
            alt="Background" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            crossOrigin="anonymous"
          />

          {/* Overlay Glass Card that matches the position of the original, to blur out the old text */}
          <div className="absolute top-[22%] left-[10%] right-[8%] bottom-[25%] rounded-[1.5rem] bg-black/10 backdrop-blur-[24px] border border-white/20 shadow-xl overflow-hidden p-6 flex flex-col">
            
            <div className="flex justify-between items-start w-full">
              {/* Top Left */}
              <div className="flex flex-col items-start gap-4 z-10">
                <div className="flex items-center gap-1.5 border border-white/30 rounded-full px-2 py-0.5 bg-white/5 backdrop-blur-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
                  <span className="text-[10px] font-semibold tracking-wider">{badge}</span>
                </div>
                <div className="text-sm font-medium leading-tight text-white/90 whitespace-pre-line">
                  {subtitle}
                </div>
              </div>

              {/* Logo Area */}
              <div className="z-10 w-24 h-24 rounded-full bg-teal-600 flex items-center justify-center shadow-lg overflow-hidden relative">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" crossOrigin="anonymous" />
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-black italic">S</span>
                    <span className="text-[10px] font-bold mt-1">Surfshark</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-auto flex justify-between items-end w-full z-10">
              <div className="text-2xl font-bold leading-tight whitespace-pre-line drop-shadow-md">
                {title}
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{brand}</span>
                <div className="w-2 h-3 rounded-sm bg-pink-400" />
              </div>
            </div>
            
            {/* Subtle gradient overlay to match original vibe */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

    </div>
  );
}
