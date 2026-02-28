import { useState, useRef } from "react";
import { Download, Upload, X, Eye, EyeOff, Trash2, Plus } from "lucide-react";
import { toPng } from "html-to-image";

// Types for our elements
type ElementType = 'text' | 'badge';
interface CardElement {
  id: number;
  type: ElementType;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  fontWeight: string;
  color: string;
}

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

  // Empty state by default for true universal feel
  const [elements, setElements] = useState<CardElement[]>([]);
  const [showLogo, setShowLogo] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoPos, setLogoPos] = useState({ x: 75, y: 10 });
  const [logoSize, setLogoSize] = useState(80);
  
  const [activeElement, setActiveElement] = useState<number | null>(null);
  const [nextId, setNextId] = useState(1);

  const cardRef = useRef<HTMLDivElement>(null);

  // Handle uploading the main background image
  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBackgroundImage(url);
      // Reset everything when a new image is uploaded
      setElements([]);
      setShowLogo(false);
      setLogoUrl(null);
      setShowGlass(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
      setShowLogo(true);
    }
  };

  const addElement = (type: ElementType) => {
    const newElement: CardElement = {
      id: nextId,
      type,
      text: type === 'text' ? 'Double click to edit' : 'NEW BADGE',
      x: 10,
      y: 10,
      fontSize: type === 'text' ? 24 : 12,
      fontWeight: type === 'text' ? 'bold' : 'semibold',
      color: '#ffffff'
    };
    setElements([...elements, newElement]);
    setActiveElement(nextId);
    setNextId(nextId + 1);
  };

  const removeElement = (id: number) => {
    setElements(elements.filter(el => el.id !== id));
    if (activeElement === id) setActiveElement(null);
  };

  const updateElement = (id: number, updates: Partial<CardElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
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

  // Drag and drop for elements inside the image area
  const handleDragStart = (e: React.DragEvent, id: number | 'logo') => {
    e.dataTransfer.setData('text/plain', id.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!cardRef.current) return;

    const containerRect = document.getElementById('image-container')?.getBoundingClientRect();
    if (!containerRect) return;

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
            Upload any image to start with a blank slate. Add text, badges, or a logo only if you want them.
          </p>
          
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-neutral-700 border-dashed rounded-3xl cursor-pointer hover:bg-neutral-900/50 transition-colors group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-neutral-300" />
              </div>
              <p className="mb-2 text-lg font-semibold text-neutral-300">Click to upload your image</p>
              <p className="text-sm text-neutral-500">PNG, JPG or GIF</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleBackgroundUpload} />
          </label>
        </div>
      </div>
    );
  }

  // Find active element for the properties panel
  const activeEl = elements.find(el => el.id === activeElement);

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

        {/* 1. Add Elements */}
        <div className="mb-6 space-y-3">
          <h2 className="text-sm font-bold text-neutral-300 uppercase tracking-wider border-b border-neutral-800 pb-2">Add Elements</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => addElement('text')}
              className="flex-1 flex items-center justify-center gap-1 bg-neutral-800 hover:bg-neutral-700 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus size={14} /> Text
            </button>
            <button 
              onClick={() => addElement('badge')}
              className="flex-1 flex items-center justify-center gap-1 bg-neutral-800 hover:bg-neutral-700 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus size={14} /> Badge
            </button>
          </div>
          
          <label className="flex items-center justify-center gap-2 w-full bg-neutral-800 hover:bg-neutral-700 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors">
            <Plus size={14} /> {showLogo ? 'Change Logo' : 'Add Logo'}
            <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          </label>
        </div>

        {/* 2. Active Element Properties */}
        {activeElement !== null && activeElement !== 999 && activeEl && (
          <div className="mb-6 space-y-4 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold capitalize">Edit {activeEl.type}</h3>
              <button onClick={() => removeElement(activeEl.id)} className="text-red-400 hover:text-red-300">
                <Trash2 size={14} />
              </button>
            </div>
            
            <textarea 
              value={activeEl.text}
              onChange={(e) => updateElement(activeEl.id, { text: e.target.value })}
              className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors resize-none"
              rows={2}
            />

            {activeEl.type === 'text' && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-neutral-400">Size</label>
                  <input 
                    type="number" 
                    value={activeEl.fontSize} 
                    onChange={(e) => updateElement(activeEl.id, { fontSize: Number(e.target.value) })}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400">Weight</label>
                  <select 
                    value={activeEl.fontWeight}
                    onChange={(e) => updateElement(activeEl.id, { fontWeight: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
                  >
                    <option value="normal">Normal</option>
                    <option value="medium">Medium</option>
                    <option value="semibold">Semibold</option>
                    <option value="bold">Bold</option>
                    <option value="black">Black</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Logo Properties */}
        {activeElement === 999 && showLogo && (
           <div className="mb-6 space-y-4 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
             <div className="flex justify-between items-center">
               <h3 className="text-sm font-bold">Edit Logo</h3>
               <button onClick={() => setShowLogo(false)} className="text-red-400 hover:text-red-300">
                 <Trash2 size={14} />
               </button>
             </div>
             
             <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Size</label></div>
                <input type="range" min="20" max="200" value={logoSize} onChange={(e) => setLogoSize(Number(e.target.value))} className="w-full accent-white" />
              </div>
           </div>
        )}

        {/* 3. Glass Overlay Controls (Optional) */}
        <div className="mb-8 space-y-4 border-t border-neutral-800 pt-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-neutral-300 uppercase tracking-wider">Frosted Glass Blur</h2>
            <button 
              onClick={() => setShowGlass(!showGlass)}
              className="flex items-center gap-1 text-xs px-2 py-1 bg-neutral-800 rounded-md hover:bg-neutral-700 transition-colors"
            >
              {showGlass ? <><EyeOff size={12}/> Hide</> : <><Eye size={12}/> Show</>}
            </button>
          </div>
          
          {showGlass && (
            <div className="space-y-4 pt-2">
              <p className="text-[10px] text-neutral-500 mb-2">Use this to blur out unwanted text on the background.</p>
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Width (%)</label></div>
                <input type="range" min="10" max="100" value={cardStyle.width} onChange={(e) => setCardStyle({...cardStyle, width: Number(e.target.value)})} className="w-full accent-white" />
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400"><label>Height (%)</label></div>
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
            </div>
          )}
        </div>

        {/* Download */}
        <div className="pt-4 mt-auto border-t border-neutral-800">
          <button 
            onClick={handleDownload}
            disabled={isDownloading || !backgroundImage}
            className="w-full flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={20} />
            {isDownloading ? "Generating..." : "Download Image"}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative w-full max-w-3xl flex-shrink-0 flex items-center justify-center bg-black rounded-3xl p-4 shadow-2xl overflow-hidden min-h-[500px]">
        <div 
          ref={cardRef}
          id="image-container"
          className="relative w-full aspect-square md:aspect-video rounded-[1.5rem] overflow-hidden bg-neutral-900 border border-neutral-800"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => setActiveElement(null)}
        >
          {/* Base User Uploaded Image */}
          {backgroundImage ? (
            <img 
              src={backgroundImage} 
              alt="Background" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-neutral-600">
              Upload an image to start
            </div>
          )}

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

          {/* Draggable Elements */}
          {elements.map(el => (
            <div
              key={el.id}
              draggable
              onDragStart={(e) => handleDragStart(e, el.id)}
              onClick={(e) => { e.stopPropagation(); setActiveElement(el.id); }}
              className={`absolute cursor-move transition-all z-20 ${activeElement === el.id ? 'ring-2 ring-white/50 bg-white/10 rounded-sm' : 'hover:ring-1 ring-white/30'}`}
              style={{ left: `${el.x}%`, top: `${el.y}%` }}
            >
              {el.type === 'badge' ? (
                <div className="flex items-center gap-1.5 border border-white/30 rounded-full px-2 py-0.5 bg-black/20 backdrop-blur-md whitespace-nowrap">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
                  <span className="text-[10px] font-semibold tracking-wider text-white">{el.text}</span>
                </div>
              ) : (
                <div 
                  className="whitespace-pre-line drop-shadow-md text-white px-1"
                  style={{ 
                    fontSize: `${el.fontSize}px`,
                    fontWeight: el.fontWeight,
                    lineHeight: 1.1
                  }}
                >
                  {el.text}
                </div>
              )}
            </div>
          ))}

          {/* Draggable Logo */}
          {showLogo && (
            <div
               draggable
               onDragStart={(e) => handleDragStart(e, 'logo')}
               onClick={(e) => { e.stopPropagation(); setActiveElement(999); }}
               className={`absolute z-30 flex items-center justify-center shadow-lg overflow-hidden cursor-move rounded-xl bg-black/20 backdrop-blur-sm p-2 ${activeElement === 999 ? 'ring-2 ring-white' : 'hover:ring-2 ring-white/50'}`}
               style={{ 
                 left: `${logoPos.x}%`, 
                 top: `${logoPos.y}%`,
                 width: `${logoSize}px`,
                 height: `${logoSize}px`
               }}
            >
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="w-full h-full object-contain pointer-events-none" crossOrigin="anonymous" />
              ) : (
                <div className="flex flex-col items-center pointer-events-none text-white">
                  <span className="text-xl font-black italic">Logo</span>
                </div>
              )}
            </div>
          )}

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
