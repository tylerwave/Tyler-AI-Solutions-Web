import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Code2, Smartphone, Monitor, Palette, CheckCircle2, Mail, Phone, MapPin, Send, CalendarClock } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

// Image imports
import heroBg from "@/assets/hero-bg.png";
import serviceWebsites from "@assets/yws_1783302324019.png";
import serviceWebApps from "@/assets/service-web-apps.png";
import serviceMobileApps from "@/assets/service-mobile-apps.png";
import serviceLogos from "@assets/DocShieldAI_Logo_1783302928067.jpg";
import aboutAnthony from "@/assets/about-anthony.png";
import veteranOwnedBadge from "@/assets/veteran-owned-badge.png";
import logoSrc from "@assets/Tyler_AI_Solutions_Logo.png";

const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  service: z.string().min(1, "Please select a service"),
  description: z.string().min(10, "Please provide more details about your project"),
});

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message is required"),
});

const callSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email address"),
  projectType: z.string().min(1, "Please select a project type"),
  callDate: z.string().min(1, "Please select a preferred date"),
  callStart: z.string().min(1, "Start time is required"),
  callEnd: z.string().min(1, "End time is required"),
  reason: z.string().min(10, "Please describe what you'd like to discuss"),
});

export default function Home() {
  const { toast } = useToast();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    }
  }, []);

  const quoteForm = useForm<z.infer<typeof quoteSchema>>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      description: "",
    },
  });

  const contactForm = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const callForm = useForm<z.infer<typeof callSchema>>({
    resolver: zodResolver(callSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      projectType: "",
      callDate: "",
      callStart: "",
      callEnd: "",
      reason: "",
    },
  });

  const onCallSubmit = async (values: z.infer<typeof callSchema>) => {
    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      toast({
        title: "Appointment booked",
        description: "Your appointment has been added to Anthony's calendar. You'll receive a confirmation email shortly.",
      });
      callForm.reset();
    } catch (err) {
      console.error("Booking error", err);
      toast({
        title: "Could not book appointment",
        description: "Something went wrong. Please try again or email tyleraisolutions@gmail.com directly.",
        variant: "destructive",
      });
    }
  };

  const onQuoteSubmit = (values: z.infer<typeof quoteSchema>) => {
    console.log(values);
    toast({
      title: "Quote Request Sent",
      description: "We will get back to you shortly with a custom quote.",
    });
    quoteForm.reset();
  };

  const onContactSubmit = (values: z.infer<typeof contactSchema>) => {
    const mailtoLink = `mailto:tyleraisolutions@gmail.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`
    )}`;
    window.location.href = mailtoLink;
    toast({
      title: "Opening email client",
      description: "Drafting your message to tyleraisolutions@gmail.com",
    });
    contactForm.reset();
  };

  const services = [
    {
      title: "Websites",
      description: "Custom, high-performance websites that capture your brand and convert visitors into customers.",
      icon: <Monitor className="w-6 h-6" />,
      image: serviceWebsites,
      link: "https://yellowroseswag.com",
    },
    {
      title: "Web Apps",
      description: "Powerful, scalable web applications built with modern frameworks to solve complex business problems.",
      icon: <Code2 className="w-6 h-6" />,
      image: serviceWebApps,
      contain: true,
    },
    {
      title: "Mobile Apps",
      description: "Native and cross-platform mobile experiences that users love to engage with.",
      icon: <Smartphone className="w-6 h-6" />,
      image: serviceMobileApps,
    },
    {
      title: "Logos",
      description: "Distinctive, memorable brand identities that stand out in crowded markets.",
      icon: <Palette className="w-6 h-6" />,
      image: serviceLogos,
      contain: true,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Dark creative studio workspace" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
          {/* Subtle noise texture */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        </div>

        <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center pt-28 pb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Digital Creation Studio
          </div>
          
          <img 
            src={logoSrc} 
            alt="Tyler AI Business Solutions" 
            className="h-28 md:h-36 w-auto object-contain drop-shadow-[0_0_16px_rgba(0,240,255,0.5)] mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-75"
          />

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground max-w-5xl leading-[1.05] mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            We Build Digital <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Experiences That Matter.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Tyler AI Business Solutions, LLC is a premium digital agency crafting exceptional websites, applications, and brand identities for forward-thinking businesses.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
            <a 
              href="#booking"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transform hover:-translate-y-1 flex items-center justify-center gap-2"
              data-testid="hero-booking-btn"
            >
              Start a Project <ArrowRight className="w-5 h-5" />
            </a>
            <Link 
              href="/previous-work"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-border bg-card/50 backdrop-blur-sm text-foreground font-semibold text-lg hover:bg-muted transition-all flex items-center justify-center"
              data-testid="hero-work-btn"
            >
              View My Work
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-muted-foreground/30 animate-bounce z-10">
          <div className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-muted-foreground/40"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 bg-background relative border-t border-border/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                Our <span className="text-primary">Services</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From strategy to execution, we deliver comprehensive digital solutions that elevate your brand and drive results.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)] rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col"
                data-testid={`service-card-${index}`}
              >
                <div className={`relative h-48 overflow-hidden ${service.contain ? 'bg-background' : ''}`}>
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className={`w-full h-full ${service.contain ? 'object-contain p-2' : 'object-cover'} transform group-hover:scale-105 transition-transform duration-700`}
                  />
                  <div className="absolute top-4 left-4 z-20 bg-background/80 backdrop-blur-md p-2 rounded-lg text-primary border border-border/50">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  {service.link ? (
                    <a
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all"
                    >
                      Visit Live Site <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  ) : (
                    <a href="#booking" className="mt-8 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 bg-card relative border-y border-border/50 overflow-hidden">
        <div className="absolute -left-40 top-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="order-2 lg:order-1 relative">
              <div className="flex items-start gap-8 mb-10">
                <img
                  src={veteranOwnedBadge}
                  alt="Veteran-Owned Business — Retired United States Air Force"
                  className="w-40 h-40 md:w-48 md:h-48 shrink-0 object-contain"
                />
                <div>
                  <h3 className="font-heading font-bold text-foreground text-2xl md:text-3xl mb-3">Proudly Veteran-Owned</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Tyler AI Business Solutions, LLC is a veteran-owned company dedicated to helping businesses leverage artificial intelligence and custom software solutions with integrity, discipline, and excellence.
                  </p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-border aspect-square max-w-md mx-auto lg:mx-0">
                <img 
                  src={aboutAnthony} 
                  alt="Anthony R. Tyler" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-background/80 backdrop-blur-md border border-border/50 rounded-xl p-4 inline-block">
                    <h4 className="font-heading font-bold text-foreground text-lg">Anthony R. Tyler</h4>
                    <p className="text-primary text-sm font-medium">Founder & Creative Director</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-primary/50 rounded-tl-3xl pointer-events-none"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-secondary/50 rounded-br-3xl pointer-events-none"></div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                The Vision Behind <br/>
                <span className="text-primary">The Craft</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-8">
                <p>
                  Based in Elgin, SC, Tyler AI Business Solutions, LLC was founded by Anthony R. Tyler with a singular focus: to build digital experiences that refuse to be ignored.
                </p>
                <p>
                  We believe that a brand's digital presence is its most powerful asset. It's not just about looking good; it's about strategic design that communicates value, builds trust, and drives meaningful engagement.
                </p>
                <p>
                  Whether we're developing a complex web application, crafting a memorable logo, or designing an intuitive mobile interface, our approach combines technical excellence with uncompromising aesthetic standards.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border/50">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-foreground">Premium Quality</h5>
                    <p className="text-sm text-muted-foreground">Uncompromising standards in every pixel and line of code.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-foreground">Strategic Design</h5>
                    <p className="text-sm text-muted-foreground">Form always follows function and business objectives.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-24 md:py-32 bg-background relative border-b border-border/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Ready to <span className="text-primary">Build?</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tell us about your project. We'll review your requirements and get back to you with a comprehensive quote and strategy.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
            
            <Form {...quoteForm}>
              <form onSubmit={quoteForm.handleSubmit(onQuoteSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={quoteForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-background border-border/50 focus:border-primary" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={quoteForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" {...field} className="bg-background border-border/50 focus:border-primary" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={quoteForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="(555) 123-4567" {...field} className="bg-background border-border/50 focus:border-primary" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={quoteForm.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-border/50 focus:border-primary">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="website">Website Design & Dev</SelectItem>
                            <SelectItem value="webapp">Web Application</SelectItem>
                            <SelectItem value="mobileapp">Mobile Application</SelectItem>
                            <SelectItem value="logo">Logo & Branding</SelectItem>
                            <SelectItem value="multiple">Multiple Services</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={quoteForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your goals, timeline, and any specific requirements..." 
                          className="min-h-[120px] bg-background border-border/50 focus:border-primary resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full py-6 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
                  data-testid="submit-quote-btn"
                >
                  Request a Quote
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Schedule a Call Section */}
      <section id="schedule-call" className="py-24 md:py-32 bg-card relative border-b border-border/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold mb-6">
              <CalendarClock className="w-4 h-4" />
              Schedule a Call
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Book a <span className="text-primary">Website</span> or <span className="text-secondary">Web App</span> Consultation
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tell us when you're free and we'll give you a call. Pick a date and the time window that works best for you.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-background border border-border rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-primary to-secondary"></div>

            <Form {...callForm}>
              <form onSubmit={callForm.handleSubmit(onCallSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={callForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Smith" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-name-input" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={callForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number</FormLabel>
                        <FormControl>
                          <Input placeholder="(555) 123-4567" type="tel" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-phone-input" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={callForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="jane@example.com" type="email" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-email-input" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={callForm.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Type</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-card border-border/50 focus:border-primary" data-testid="call-project-select">
                              <SelectValue placeholder="Select one" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Website">Website</SelectItem>
                            <SelectItem value="Web App">Web App</SelectItem>
                            <SelectItem value="Website + Web App">Website + Web App</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={callForm.control}
                  name="callDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-date-input" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div>
                  <label className="text-sm font-medium leading-none">Best Time to Call Between</label>
                  <div className="grid grid-cols-2 gap-6 mt-2">
                    <FormField
                      control={callForm.control}
                      name="callStart"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input type="time" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-start-input" />
                          </FormControl>
                          <p className="text-xs text-muted-foreground mt-1">From</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={callForm.control}
                      name="callEnd"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input type="time" {...field} className="bg-card border-border/50 focus:border-primary" data-testid="call-end-input" />
                          </FormControl>
                          <p className="text-xs text-muted-foreground mt-1">To</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <FormField
                  control={callForm.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Reason for Call</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Briefly describe what you'd like to discuss..."
                          className="min-h-[110px] bg-card border-border/50 focus:border-primary resize-none"
                          {...field}
                          data-testid="call-reason-input"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full py-6 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
                  data-testid="submit-call-btn"
                >
                  <CalendarClock className="w-5 h-5 mr-2" />
                  Request Appointment
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Your request will be added directly to our calendar and you'll get a Google Calendar invite at the email you provided.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-card relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                Get in <span className="text-primary">Touch</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-lg">
                Have a general inquiry or want to say hello? Drop us a line. We typically respond within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground text-lg">Email</h5>
                    <a href="mailto:tyleraisolutions@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                      tyleraisolutions@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground text-lg">Phone</h5>
                    <a href="tel:803-795-8942" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                      803-795-8942
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground text-lg">Location</h5>
                    <p className="text-muted-foreground text-lg">
                      Elgin, SC
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border rounded-2xl p-8 shadow-lg">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-8">Send a Message</h3>
              
              <Form {...contactForm}>
                <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={contactForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} className="bg-card border-border/50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={contactForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Your email" type="email" {...field} className="bg-card border-border/50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={contactForm.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="What is this regarding?" {...field} className="bg-card border-border/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={contactForm.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Your message..." 
                            className="min-h-[150px] bg-card border-border/50 resize-none"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full font-bold flex items-center justify-center gap-2 group"
                    data-testid="submit-contact-btn"
                  >
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
