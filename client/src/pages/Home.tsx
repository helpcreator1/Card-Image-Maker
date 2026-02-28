import { useState, useRef } from "react";
import { Download, Upload, X, Eye, EyeOff } from "lucide-react";
import { toPng } from "html-to-image";

export default function Home() {
  // Main background image state
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Toggle glass overlay
  const [showGlass, setShowGlass] = useState(false);

  // Card customization state
  const [cardStyle, setCardStyle] = useState({
    top: 20,
    left: 10,
    width: 80,
    height: 60,
    blur: 16,
    opacity: 10,
    borderRadius: 24,
  });

  // Card Content State
  const [elements, setElements] = useState([
    { id: 1, type: 'badge', text: 'HOT', x: 5, y: 5 },
    { id: 2, type: 'title', text: 'Product Title', x: 5, y: 70 },
    { id: 3, type: 'subtitle', text: 'Description goes here', x: 5, y: 20 },
    { id: 4, type: 'brand', text: 'Brand Name', x: 75, y: 85 },
  ]);

  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoPos, setLogoPos] = useState({ x: 75, y: 10 });
  const [activeElement, setActiveElement] = useState<number | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);

  // Handle uploading the main background image
  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBackgroundImage(url);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current || !backgroundImage) return;
    
    setIsDownloading(true);
    // Hide UI elements before capture
    setActiveElement(null);
    
    // Give state a moment to update and remove selection borders
    setTimeout(async () => {
      try {
        const dataUrl = await toPng(cardRef.current!, {
          quality: 1,
          pixelRatio: 2, 
          skipFonts: true,
        });
        
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "custom-product.png";
        link.click();
      } catch (error) {
        console.error("Error saving image:", error);
        alert("There was an issue generating the image. Please try again.");
      } finally {
        setIsDownloading(false);
      }
    }, 100);
  };

  const updateElementText = (id: number, newText: string) => {
    setElements(elements.map(el => el.id === id ? { ...el, text: newText } : el));
  };

  // Drag and drop for elements inside the image area
  const handleDragStart = (e: React.DragEvent, id: number | 'logo') => {
    e.dataTransfer.setData('text/plain', id.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!cardRef.current) return;

    // Get drop position relative to the main image container
    const containerRect = document.getElementById('image-container')?.getBoundingClientRect();
    if (!containerRect) return;

    // Calculate percentage position relative to the main container
    const x = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    const y = ((e.clientY - containerRect.top) / containerRect.height) * 100;

    if (id === 'logo') {
      setLogoPos({ x, y });
    } else {
      setElements(elements.map(el => 
        el.id.toString() === id 
          ? { ...el, x: Math.max(0, Math.min(x, 90)), y: Math.max(0, Math.min(y, 90)) } 
          : el
      ));
    }
  };

  // If no background image is uploaded yet, show the upload screen
  if (!backgroundImage) {
    return (
      <div className="min-h-screen w-full bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 font-sans">
        <div className="max-w-xl w-full text-center space-y-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Universal Image Editor
          </h1>
          <p className="text-neutral-400 text-lg">
            Upload any image to easily add and position custom text, badges, and logos directly on top of it.
          </p>
          
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-neutral-700 border-dashed rounded-3xl cursor-pointer hover:bg-neutral-900/50 transition-colors group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-neutral-300" />
              </div>
              <p className="mb-2 text-lg font-semibold text-neutral-300">Click to upload your image</p>
              <p className="text-sm text-neutral-500">PNG, JPG or GIF (Any size)</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleBackgroundUpload} />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white p-6 flex flex-col lg:flex-row gap-8 items-start justify-center font-sans">
      
      {/* Universal Editor Controls */}
      <div className="w-full lg:w-96 flex-shrink-0 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Studio</h1>
          <button 
            onClick={() => setBackgroundImage(null)}
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1"
          >
            <X size={14} /> Start Over
          </button>
        </div>

        {/* 1. Text Content */}
        <div className="mb-8 space-y-4">
          <h2 className="text-sm font-bold text-neutral-300 uppercase tracking-wider border-b border-neutral-800 pb-2 flex justify-between items-center">
            Content 
            <span className="text-[10px] normal-case font-normal text-neutral-500">(Drag elements on image)</span>
          </h2>
          
          {elements.map(el => (
            <div key={el.id} className={`p-2 rounded-lg border transition-colors ${activeElement === el.id ? 'border-white bg-white/5' : 'border-transparent hover:bg-white/5'}`} onClick={() => setActiveElement(el.id)}>
              <label className="block text-xs font-medium text-neutral-400 mb-1 capitalize">{el.type}</label>
              {el.type === 'subtitle' || el.type === 'title' ? (
                 <textarea 
                  value={el.text}
                  onChange={(e) => updateElementText(el.id, e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors resize-none"
                />
              ) : (
                <input 
                  type="text" 
                  value={el.text}
                  onChange={(e) => updateElementText(el.id, e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors"
                />
              )}
            </div>
          ))}

          <div className="p-2">
            <label className="block text-xs font-medium text-neutral-400 mb-2">Custom Logo</label>
            <label className="flex items-center justify-center gap-2 w-full bg-neutral-800 border border-neutral-700 border-dashed rounded-lg px-3 py-3 text-sm cursor-pointer hover:bg-neutral-700 transition-colors">
              <Upload size={14} />
              <span>{logoUrl ? 'Change Logo' : 'Upload Logo'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
            </label>
          </div>
        </div>

        {/* 2. Glass Overlay Controls (Optional feature to hide things) */}
        <div className="mb-8 space-y-4 border-t border-neutral-800 pt-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-neutral-300 uppercase tracking-wider">Frosted Glass Overlay</h2>
            <button 
              onClick={() => setShowGlass(!showGlass)}
              className="flex items-center gap-1 text-xs px-2 py-1 bg-neutral-800 rounded-md hover:bg-neutral-700 transition-colors"
            >
              {showGlass ? <><EyeOff size={12}/> Disable</> : <><Eye size={12}/> Enable</>}
            </button>
          </div>
          
          <p className="text-xs text-neutral-500">Enable this if you need to blur out text on your original image.</p>
          
          {showGlass && (
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Width (%)</label><span>{cardStyle.width}%</span></div>
                <input type="range" min="10" max="100" value={cardStyle.width} onChange={(e) => setCardStyle({...cardStyle, width: Number(e.target.value)})} className="w-full accent-white" />
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Height (%)</label><span>{cardStyle.height}%</span></div>
                <input type="range" min="10" max="100" value={cardStyle.height} onChange={(e) => setCardStyle({...cardStyle, height: Number(e.target.value)})} className="w-full accent-white" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>X Pos</label></div>
                  <input type="range" min="0" max="100" value={cardStyle.left} onChange={(e) => setCardStyle({...cardStyle, left: Number(e.target.value)})} className="w-full accent-white" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Y Pos</label></div>
                  <input type="range" min="0" max="100" value={cardStyle.top} onChange={(e) => setCardStyle({...cardStyle, top: Number(e.target.value)})} className="w-full accent-white" />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Blur</label></div>
                <input type="range" min="0" max="50" value={cardStyle.blur} onChange={(e) => setCardStyle({...cardStyle, blur: Number(e.target.value)})} className="w-full accent-white" />
              </div>
            </div>
          )}
        </div>

        {/* Download */}
        <div className="pt-4 mt-auto border-t border-neutral-800">
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={20} />
            {isDownloading ? "Generating..." : "Download Image"}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative w-full max-w-2xl flex-shrink-0 flex items-center justify-center bg-black rounded-3xl p-4 shadow-2xl overflow-hidden">
        <div 
          ref={cardRef}
          id="image-container"
          className="relative w-full aspect-square rounded-[1.5rem] overflow-hidden bg-neutral-900"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {/* Base User Uploaded Image */}
          <img 
            src={backgroundImage} 
            alt="Background" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            crossOrigin="anonymous"
          />

          {/* Dynamic Glass Overlay (Optional) */}
          {showGlass && (
            <div 
              className="absolute border border-white/20 shadow-xl overflow-hidden pointer-events-none"
              style={{
                top: `${cardStyle.top}%`,
                left: `${cardStyle.left}%`,
                width: `${cardStyle.width}%`,
                height: `${cardStyle.height}%`,
                backdropFilter: `blur(${cardStyle.blur}px)`,
                WebkitBackdropFilter: `blur(${cardStyle.blur}px)`,
                backgroundColor: `rgba(0, 0, 0, ${cardStyle.opacity / 100})`,
                borderRadius: `${cardStyle.borderRadius}px`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            </div>
          )}

          {/* Draggable Elements - Now relative to the main container */}
          {elements.map(el => (
            <div
              key={el.id}
              draggable
              onDragStart={(e) => handleDragStart(e, el.id)}
              onClick={(e) => { e.stopPropagation(); setActiveElement(el.id); }}
              className={`absolute cursor-move transition-colors group z-20 ${activeElement === el.id ? 'ring-1 ring-white/50 bg-white/5' : 'hover:ring-1 ring-white/20'}`}
              style={{ left: `${el.x}%`, top: `${el.y}%` }}
            >
              {el.type === 'badge' && (
                <div className="flex items-center gap-1.5 border border-white/30 rounded-full px-2 py-0.5 bg-white/5 backdrop-blur-md whitespace-nowrap">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
                  <span className="text-[10px] font-semibold tracking-wider">{el.text}</span>
                </div>
              )}
              
              {el.type === 'subtitle' && (
                <div className="text-sm font-medium leading-tight text-white/90 whitespace-pre-line max-w-[200px]">
                  {el.text}
                </div>
              )}
              
              {el.type === 'title' && (
                <div className="text-2xl md:text-3xl font-bold leading-tight whitespace-pre-line drop-shadow-md max-w-[300px]">
                  {el.text}
                </div>
              )}
              
              {el.type === 'brand' && (
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="text-sm font-bold drop-shadow-md">{el.text}</span>
                  <div className="w-2 h-3 rounded-sm bg-pink-400 drop-shadow-md" />
                </div>
              )}
            </div>
          ))}

          {/* Draggable Logo */}
          <div
             draggable
             onDragStart={(e) => handleDragStart(e, 'logo')}
             onClick={(e) => { e.stopPropagation(); setActiveElement(999); }}
             className={`absolute z-30 w-20 h-20 md:w-24 md:h-24 rounded-full bg-teal-600 flex items-center justify-center shadow-lg overflow-hidden cursor-move ${activeElement === 999 ? 'ring-2 ring-white' : 'hover:ring-2 ring-white/50'}`}
             style={{ left: `${logoPos.x}%`, top: `${logoPos.y}%` }}
          >
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="w-full h-full object-cover pointer-events-none" crossOrigin="anonymous" />
            ) : (
              <div className="flex flex-col items-center pointer-events-none">
                <span className="text-3xl font-black italic">Logo</span>
              </div>
            )}
          </div>

        </div>
      </div>
      
      <style dangerouslySetContent={`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `} />
    </div>
  );
}
