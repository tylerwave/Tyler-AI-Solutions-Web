import { Link } from "wouter";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import logoSrc from "@assets/Tyler_AI_Business_Solutions_Logo_1776200978957.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-display font-bold text-2xl tracking-tighter flex items-center gap-3 mb-6">
              <img src={logoSrc} alt="Tyler AI Business Solutions" className="h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]" />
              Tyler AI Business Solutions
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              A premium digital creation studio crafting exceptional websites, applications, and brand identities for forward-thinking businesses.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-6">Explore</h4>
            <ul className="space-y-4">
              <li>
                <a href="/#services" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  Services
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </a>
              </li>
              <li>
                <a href="/#about" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  About Studio
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </a>
              </li>
              <li>
                <Link href="/previous-work" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  Previous Work
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:tbssystems001@gmail.com" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary" />
                  tbssystems001@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:803-795-8942" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  803-795-8942
                </a>
              </li>
              <li className="text-muted-foreground flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                Elgin, SC
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Tyler AI Business Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Designed with intent.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
