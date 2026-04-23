import { ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import tbslLogo from "@/assets/portfolio-tbsl-logo.png";
import photoSorter from "@/assets/portfolio-photo-sorter.png";
import leadFlow from "@/assets/portfolio-lead-flow.png";

const portfolioItems = [
  {
    title: "Yellow Rose Swag & Design",
    description: "A custom e-commerce website for Yellow Rose Swag & Design, featuring a full product catalog, online ordering, and brand-forward design.",
    category: "Website",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop",
    link: "https://yellowroseswag.com/"
  },
  {
    title: "Sermon/Lesson Builder",
    description: "A powerful web application for creating and organizing sermons and lessons. Features an intuitive builder interface for structuring content, adding scripture references, and preparing presentations.",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop",
    link: "https://sermon-builder.replit.app"
  },
  {
    title: "Tyler AI Business Solutions",
    description: "Complete brand identity design including a premium 3D logomark with metallic finishes, tech-inspired motifs, and full typography guidelines for a digital services company.",
    category: "Logo & Branding",
    image: tbslLogo,
    link: "https://tyler-buisness-solutions.replit.app/"
  },
  {
    title: "Photo Sorter",
    description: "A smart web application for organizing and sorting photo collections. Features an intuitive dashboard for managing, categorizing, and browsing images with ease.",
    category: "Web App",
    image: photoSorter,
    link: "https://photo-image-sorter.replit.app/dashboard"
  },
  {
    title: "Lead Flow",
    description: "A lead management web application for tracking and nurturing sales prospects. Features a clean dashboard for organizing contacts, monitoring pipeline stages, and driving conversions.",
    category: "Web App",
    image: leadFlow,
    link: "https://lead-flow-web.replit.app"
  },
  {
    title: "Oasis Wellness Expo",
    description: "Promotional materials including digital flyers and a 24-page interactive brochure for an international health and wellness exposition in Miami.",
    category: "Flyers & Brochures",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=2070&auto=format&fit=crop",
    link: "#"
  },
  {
    title: "Voice Recorder Transcriber",
    description: "An audio-first app that records voice notes and instantly transcribes them into clean, searchable text \u2014 perfect for capturing ideas, meetings, and interviews on the go.",
    category: "App",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2070&auto=format&fit=crop",
    link: "https://audio-attachments.replit.app"
  },
  {
    title: "Mobile App",
    description: "A native-feeling mobile experience designed for everyday use, with intuitive navigation, smooth animations, and offline-friendly performance.",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
    link: "#"
  },
  {
    title: "Website",
    description: "A high-performance, mobile-first website crafted for clarity, conversion, and brand impact \u2014 built with modern frameworks and SEO best practices.",
    category: "Website",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=2070&auto=format&fit=crop",
    link: "#"
  }
];

export default function PreviousWork() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
            Selected <span className="text-primary">Works</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            A showcase of our recent projects across web, mobile, and brand design. Each piece represents our commitment to premium craftsmanship and strategic execution.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <a 
              key={index}
              href={item.link !== "#" ? item.link : undefined}
              target={item.link !== "#" ? "_blank" : undefined}
              rel={item.link !== "#" ? "noopener noreferrer" : undefined}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col cursor-pointer"
              data-testid={`portfolio-item-${index}`}
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-luminosity"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 text-xs font-semibold bg-background/80 backdrop-blur-md text-primary border border-primary/20 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow relative">
                <div className="absolute top-0 right-8 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg transform opacity-0 translate-y-4 group-hover:opacity-100 group-hover:-translate-y-1/2 transition-all duration-500 z-20">
                  <ExternalLink className="w-5 h-5" />
                </div>
                
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {item.description}
                </p>
                
                <div className="mt-8 pt-6 border-t border-border/50">
                  <span className="inline-flex items-center text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    View Project Details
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
            Ready to start your next project?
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
