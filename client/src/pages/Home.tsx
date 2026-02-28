import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      
      <div className="z-10 flex flex-col items-center w-full max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
            Crafted for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Elegance</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A demonstration of a modern, highly-polished product card featuring advanced hover states, dynamic lighting, and beautiful typography.
          </p>
        </div>

        <ProductCard />
      </div>
    </div>
  );
}