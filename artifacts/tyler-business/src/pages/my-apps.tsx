import { ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const apps = [
  {
    title: "Lumina",
    description: "A live application built and maintained by Tyler AI Business Solutions, LLC. Launch it to explore the full experience.",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    link: "https://lumina.tyleraisolutions.com"
  }
];

export default function MyApps() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group self-start"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
            My <span className="text-primary">Apps</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Live applications built by Tyler AI Business Solutions, LLC. Click the card to try and subscribe to apps.
          </p>
        </div>

        {/* Apps Grid */}
        <div className="flex flex-wrap justify-center gap-8">
          {apps.map((app, index) => (
            <a 
              key={index}
              href={app.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col cursor-pointer"
              data-testid={`app-item-${index}`}
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={app.image} 
                  alt={app.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-luminosity"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 text-xs font-semibold bg-background/80 backdrop-blur-md text-primary border border-primary/20 rounded-full">
                    {app.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow relative">
                <div className="absolute top-0 right-8 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg transform opacity-0 translate-y-4 group-hover:opacity-100 group-hover:-translate-y-1/2 transition-all duration-500 z-20">
                  <ExternalLink className="w-5 h-5" />
                </div>
                
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {app.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {app.description}
                </p>
                
                <div className="mt-8 pt-6 border-t border-border/50">
                  <span className="inline-flex items-center text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    Open App
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-32 p-12 rounded-3xl bg-gradient-to-br from-card to-background border border-border text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
          <div className="absolute -right-40 -top-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
          
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 relative z-10">
            Want an app like this for your business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto relative z-10">
            Let's collaborate to build something extraordinary for your business.
          </p>
          <Link 
            href="/#booking"
            className="inline-flex px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transform hover:-translate-y-1 relative z-10"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
