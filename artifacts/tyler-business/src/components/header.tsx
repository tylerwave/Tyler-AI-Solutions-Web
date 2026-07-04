import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoSrc from "@assets/Tyler_AI_Solutions_Logo.png";

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks: { label: string; id?: string; path?: string }[] = [
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "My Work", path: "/previous-work" },
    { label: "My Apps", path: "/my-apps" },
    { label: "Book a Call", id: "schedule-call" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border/50 shadow-sm"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <a 
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (location !== "/") {
              window.location.href = "/";
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="font-display font-bold text-xl tracking-tighter flex flex-col items-start gap-1 group cursor-pointer"
        >
          <img src={logoSrc} alt="Tyler AI Business Solutions" className="h-16 w-auto object-contain drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]" />
          <span className="hidden sm:flex flex-col text-sm leading-tight">
            <span>Tyler AI Business</span>
            <span>Solutions, LLC</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.path ? (
              <Link 
                key={link.label} 
                href={link.path}
                className={`text-sm font-medium hover:text-primary transition-colors ${location === link.path ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            )
          ))}
          <button 
            onClick={() => scrollToSection("booking")}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transform hover:-translate-y-0.5"
            data-testid="header-booking-btn"
          >
            Get a Quote
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            link.path ? (
              <Link 
                key={link.label} 
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium p-2 hover:bg-muted rounded-md"
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id)}
                className="text-lg font-medium p-2 hover:bg-muted rounded-md text-left"
              >
                {link.label}
              </button>
            )
          ))}
          <button 
            onClick={() => scrollToSection("booking")}
            className="bg-primary text-primary-foreground p-3 rounded-md text-center font-bold mt-2"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}
