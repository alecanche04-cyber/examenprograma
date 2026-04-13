export default function AboutPage() {
  return (
    <main className="container mx-auto py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl font-black tracking-tight leading-none text-primary">
            Redefining <br />
            <span className="italic font-light text-foreground">Luxury Real Estate</span>
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed">
            LUXU was founded on the principle that property discovery should be as extraordinary as the spaces themselves. 
            We curate only the finest listings, ensuring our clients access a world of unparalleled quality and exclusivity.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div>
              <h3 className="text-3xl font-bold">$2.4B+</h3>
              <p className="text-muted-foreground">Portfolio Value</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">120+</h3>
              <p className="text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-square">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-3" />
          <div className="absolute inset-0 bg-muted rounded-3xl flex items-center justify-center overflow-hidden border border-border shadow-2xl">
             <img 
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80" 
               alt="Luxury Office" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </div>
    </main>
  );
}
