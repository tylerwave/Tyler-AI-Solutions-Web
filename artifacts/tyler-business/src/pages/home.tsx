import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, BarChart3, CheckCircle2, ChevronRight, Globe2, LineChart, Shield, Target, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Optional: Images we'll generate and import
// If they aren't ready or fail, we have fallbacks.
import heroBg from "@/assets/hero-bg.png";
import logisticsImg from "@/assets/logistics.png";
import executiveImg from "@/assets/executive.png";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-border py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="font-heading font-bold text-primary-foreground text-xl">T</span>
            </div>
            <span className={`font-heading font-semibold text-lg tracking-tight ${scrolled ? "text-foreground" : "text-white"}`}>
              Tyler Solutions
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {["Expertise", "Services", "Impact", "Leadership"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? "text-muted-foreground" : "text-white/80 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center">
            <Button variant={scrolled ? "default" : "secondary"} className="rounded-none font-semibold px-6">
              Partner With Us
            </Button>
          </div>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Operations Center"
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1586528116311-ad8ed7450900?q=80&w=2070&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary-foreground bg-primary/20 backdrop-blur-sm px-4 py-1.5 rounded-none font-medium tracking-wide">
              STRATEGY meets EXECUTION
            </Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.1] mb-6">
              Engineered precision. <br />
              <span className="text-primary">Human execution.</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl font-light">
              We help mid-market companies streamline operations, optimize complex supply chains, and scale efficiently. The strategic rigor of a top-tier consultancy, grounded by the roll-up-your-sleeves reality of a logistics operator.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-none h-14 px-8 text-base font-semibold">
                Transform Your Operations
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 px-8 text-base font-semibold bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white">
                View Our Methodology
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Logo Bar / Trust */}
      <section className="py-12 border-b bg-muted/30">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-8">
            Trusted by operations directors at growing companies
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale">
            {["Acme Corp", "Nexus Logistics", "Vanguard", "Pinnacle Ops", "Meridian"].map((company) => (
              <div key={company} className="text-xl md:text-2xl font-heading font-bold text-secondary">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Tyler Difference */}
      <section id="expertise" className="py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Not just a vendor. <br />A strategic operating partner.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Most consultancies leave you with a slide deck. Most logistics providers just move boxes. We do both—architecting the strategy and remaining in the trenches until it's executed perfectly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Strategic Rigor",
                desc: "Data-driven operational modeling that identifies bottlenecks before they impact your bottom line. We analyze, we don't guess."
              },
              {
                icon: Shield,
                title: "Flawless Execution",
                desc: "We own the implementation. Our logistics roots mean we understand warehouse floors, carrier networks, and the reality of physical scale."
              },
              {
                icon: Users,
                title: "Human Warmth",
                desc: "Change management requires trust. We build genuine partnerships with your team, ensuring new processes are adopted, not just dictated."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 border bg-card hover:border-primary/50 transition-colors group">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-heading font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services with Image */}
      <section id="services" className="py-32 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
                Comprehensive operational scaling.
              </h2>
              <p className="text-xl text-white/70 mb-12 font-light">
                Our capabilities span the entire operational lifecycle, ensuring your infrastructure can support your growth trajectory without fracturing.
              </p>

              <div className="space-y-8">
                {[
                  {
                    title: "Supply Chain Optimization",
                    desc: "End-to-end network design, carrier negotiation, and inventory placement strategies."
                  },
                  {
                    title: "Facility & Logistics Design",
                    desc: "Warehouse layout, automation integration, and fulfillment workflow engineering."
                  },
                  {
                    title: "Operational Turnarounds",
                    desc: "Rapid intervention for distressed operations, restoring service levels and margin."
                  }
                ].map((service, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-semibold text-white mb-2">{service.title}</h4>
                      <p className="text-white/60 leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4"></div>
              <img
                src={logisticsImg}
                alt="Modern Warehouse"
                className="relative z-10 w-full h-[600px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1935&auto=format&fit=crop";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Impact / Stats */}
      <section id="impact" className="py-32 border-b">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-heading font-bold mb-16">The impact of precision.</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { val: "32%", label: "Average Margin Improvement" },
              { val: "2.4x", label: "Throughput Increase" },
              { val: "99.9%", label: "Fulfillment Accuracy" },
              { val: "14+", label: "Months to ROI" }
            ].map((stat, i) => (
              <div key={i} className="p-8">
                <div className="text-5xl md:text-6xl font-heading font-bold text-primary mb-4">{stat.val}</div>
                <div className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Methodology */}
      <section className="py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">How we operate.</h2>
            <p className="text-xl text-muted-foreground">A proven, systematic approach to untangling operational complexity.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Diagnostic", desc: "Deep-dive analysis of current state, bottlenecks, and systemic failures." },
              { step: "02", title: "Architecture", desc: "Designing the future-state operating model and transition roadmap." },
              { step: "03", title: "Implementation", desc: "Boots-on-the-ground execution. We drive the change alongside your team." },
              { step: "04", title: "Optimization", desc: "Continuous refinement and handover of sustainable processes." }
            ].map((phase, i) => (
              <Card key={i} className="border-none shadow-none bg-transparent">
                <CardContent className="p-6">
                  <div className="text-5xl font-heading font-bold text-primary/20 mb-6">{phase.step}</div>
                  <h4 className="text-2xl font-heading font-semibold mb-3">{phase.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{phase.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Leadership */}
      <section id="leadership" className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <img
                src={executiveImg}
                alt="Leadership"
                className="w-full max-w-md mx-auto aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Built by operators, for operators.
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Tyler Solutions was founded on a simple premise: strategy without execution is just theory. We bring decades of hard-won experience managing complex logistics networks and scaling mid-market enterprises.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We understand the pressure of the supply chain because we've lived it. When you partner with us, you're getting veterans who know how to navigate crises and architect sustainable growth.
              </p>
              <div className="pt-8 border-t border-border">
                <p className="font-heading font-bold text-xl mb-1">Marcus Tyler</p>
                <p className="text-primary font-semibold">Managing Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-heading font-bold mb-8 text-white">
              Ready to build an operation that scales?
            </h2>
            <p className="text-2xl text-white/80 mb-12 font-light">
              Stop letting operational friction cap your growth. Let's engineer a solution.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" className="rounded-none h-16 px-10 text-lg font-bold w-full sm:w-auto">
                Schedule a Consultation
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-16 px-10 text-lg font-bold bg-transparent text-white border-white hover:bg-white/10 hover:text-white w-full sm:w-auto">
                Read Our Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <span className="font-heading font-bold text-white text-xl">T</span>
                </div>
                <span className="font-heading font-semibold text-xl text-white">
                  Tyler Solutions
                </span>
              </div>
              <p className="text-white/60 max-w-sm leading-relaxed">
                Engineered precision. Human execution. The premier operations and logistics partner for growing mid-market companies.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-white mb-6">Expertise</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Supply Chain Design</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Logistics Optimization</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Operational Turnarounds</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Facility Engineering</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Methodology</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© {new Date().getFullYear()} Tyler Business Solutions and Logistics. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
