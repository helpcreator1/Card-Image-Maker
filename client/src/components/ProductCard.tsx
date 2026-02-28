import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useState } from "react";

// Import the generated image
import watchImage from "../assets/images/product-watch.png";

export default function ProductCard() {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative group w-full max-w-sm rounded-[2rem] bg-card p-4 shadow-2xl transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid="card-product-watch"
    >
      {/* Favorite Button */}
      <button 
        onClick={() => setIsLiked(!isLiked)}
        className="absolute right-8 top-8 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/50 backdrop-blur-md transition-transform hover:scale-110"
        data-testid="button-favorite"
      >
        <Heart 
          size={20} 
          className={`transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
        />
      </button>

      {/* Image Container */}
      <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-[1.5rem] bg-neutral-900 flex items-center justify-center">
        {/* Glow effect behind image */}
        <motion.div 
          animate={{ opacity: isHovered ? 0.8 : 0.4, scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-primary/20 blur-2xl"
        />
        
        <motion.img 
          animate={{ 
            scale: isHovered ? 1.08 : 1,
            rotate: isHovered ? -2 : 0,
            y: isHovered ? -5 : 0
          }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          src={watchImage} 
          alt="Matte Black Smartwatch" 
          className="relative z-10 h-full w-full object-cover drop-shadow-2xl mix-blend-lighten"
        />
        
        {/* Badge */}
        <div className="absolute left-4 top-4 z-10 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur-md">
          New Arrival
        </div>
      </div>

      {/* Content */}
      <div className="px-2">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">Wearables</p>
          <div className="flex items-center gap-1 text-amber-400">
            <Star size={14} className="fill-current" />
            <span className="text-sm font-bold text-foreground">4.9</span>
          </div>
        </div>

        <h3 className="mb-2 font-serif text-2xl font-bold tracking-tight text-foreground">
          Obsidian Chrono
        </h3>
        
        <p className="mb-6 line-clamp-2 text-sm text-muted-foreground">
          Minimalist matte black smartwatch with advanced health tracking and a seamless titanium unibody design.
        </p>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Price</p>
            <p className="font-sans text-3xl font-black text-foreground">
              $299<span className="text-lg text-muted-foreground">.00</span>
            </p>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
            data-testid="button-add-to-cart"
          >
            <ShoppingCart size={22} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
