import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Phone, MessageCircle, Mail, CheckCircle2, Factory, Award, Zap, Wrench, ShieldCheck, ArrowRight, ChevronDown, Globe, Menu, X } from "lucide-react";
import heroMixer from "@/assets/hero-mixer.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "High Speed Heater Cooler Mixer Manufacturer | Primetech Industries Ahmedabad" },
      { name: "description", content: "ISO 9001:2015 certified Heater Cooler Mixer for PVC, WPC, masterbatch & cable compound. 33 years, 3,000+ installations across 25 countries." },
      { property: "og:title", content: "High Speed Heater Cooler Mixer | Primetech Industries" },
      { property: "og:description", content: "Built for 24/7 industrial mixing — PVC, WPC, masterbatch, cable compound. Ahmedabad, India." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const PHONE = "[DUMMY — phone number]";
const WHATSAPP = "[DUMMY — WhatsApp number]";
const EMAIL = "[DUMMY — email address]";

function AnimatedCounter({ end, duration = 2000, prefix = "", suffix = "" }: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <>{prefix}{count.toLocaleString()}{suffix}</>;
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Opening />
      <Specs />
      <Applications />
      <WhyUs />
      <Logos />
      <FAQ />
      <CTASection />
      <Footer />
    </div>
  );
}

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
      <div className="container mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary flex items-center justify-center text-primary-foreground font-display text-lg sm:text-xl rotate-3 shadow-[var(--shadow-elegant)] group-hover:rotate-0 transition-transform">
            P
          </div>
          <div>
            <div className="font-display text-lg sm:text-xl tracking-wide leading-none">PRIMETECH</div>
            <div className="text-[9px] sm:text-[10px] tracking-[0.3em] text-muted-foreground">INDUSTRIES</div>
          </div>
        </Link>

        {/* Product Navigation Buttons */}
        <nav className="hidden md:flex items-center gap-1.5 bg-secondary/80 p-1.5 rounded-xl border">
          <Link
            to="/"
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold shadow-sm" }}
            inactiveProps={{ className: "text-foreground/80 hover:text-foreground hover:bg-accent/60" }}
            className="px-4 py-2 rounded-lg text-sm transition-all"
          >
            Heater Cooler Mixer
          </Link>
          <Link
            to="/pulverizer"
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold shadow-sm" }}
            inactiveProps={{ className: "text-foreground/80 hover:text-foreground hover:bg-accent/60" }}
            className="px-4 py-2 rounded-lg text-sm transition-all"
          >
            Pulverizer
          </Link>
          <Link
            to="/granulator"
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold shadow-sm" }}
            inactiveProps={{ className: "text-foreground/80 hover:text-foreground hover:bg-accent/60" }}
            className="px-4 py-2 rounded-lg text-sm transition-all"
          >
            Granulator
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a href={PHONE.includes("DUMMY") ? "#" : `tel:${PHONE}`}>
            <Button size="sm" className="bg-primary hover:bg-primary-glow text-primary-foreground gap-1.5 shadow-sm text-xs sm:text-sm h-9 px-3 sm:px-4">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span>Call Now</span>
            </Button>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border bg-secondary/50 text-foreground hover:bg-accent focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-card px-4 py-3 space-y-1.5 shadow-lg">
          <div className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase px-3 py-1">Select Machine Product:</div>
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold" }}
            inactiveProps={{ className: "hover:bg-accent text-foreground" }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span>Heater Cooler Mixer</span>
          </Link>
          <Link
            to="/pulverizer"
            onClick={() => setMobileMenuOpen(false)}
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold" }}
            inactiveProps={{ className: "hover:bg-accent text-foreground text-foreground/80" }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span>Plastic Pulverizer</span>
          </Link>
          <Link
            to="/granulator"
            onClick={() => setMobileMenuOpen(false)}
            activeProps={{ className: "bg-primary text-primary-foreground font-semibold" }}
            inactiveProps={{ className: "hover:bg-accent text-foreground text-foreground/80" }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span>Plastic Granulator</span>
          </Link>
        </div>
      )}

      {/* Mobile bar */}
      <div className="flex md:hidden border-t px-2 py-1.5 bg-secondary/40 justify-around text-xs font-medium overflow-x-auto gap-1">
        <Link
          to="/"
          activeProps={{ className: "bg-primary text-primary-foreground font-bold shadow-xs" }}
          inactiveProps={{ className: "text-foreground/80 hover:bg-accent/50" }}
          className="py-1 px-3 rounded-md text-[11px] whitespace-nowrap transition-colors"
        >
          Mixer
        </Link>
        <Link
          to="/pulverizer"
          activeProps={{ className: "bg-primary text-primary-foreground font-bold shadow-xs" }}
          inactiveProps={{ className: "text-foreground/80 hover:bg-accent/50" }}
          className="py-1 px-3 rounded-md text-[11px] whitespace-nowrap transition-colors"
        >
          Pulverizer
        </Link>
        <Link
          to="/granulator"
          activeProps={{ className: "bg-primary text-primary-foreground font-bold shadow-xs" }}
          inactiveProps={{ className: "text-foreground/80 hover:bg-accent/50" }}
          className="py-1 px-3 rounded-md text-[11px] whitespace-nowrap transition-colors"
        >
          Granulator
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 md:py-24 lg:py-28" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 opacity-30">
        <img src={heroMixer} alt="" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, oklch(0.14 0.02 240 / 0.95) 0%, oklch(0.14 0.02 240 / 0.6) 60%, transparent 100%)" }} />
      </div>
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-20" style={{
        background: "linear-gradient(135deg, transparent 40%, var(--primary) 100%)",
        clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)"
      }} />

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="max-w-3xl text-white">
          <h1 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] sm:leading-[1.1] mb-4 sm:mb-5 tracking-tight">
            High Speed <span className="block bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">Heater Cooler Mixer</span>
          </h1>

          <div className="text-sm sm:text-lg md:text-xl text-primary-glow/90 font-medium leading-snug mb-5 sm:mb-7 border-l-4 border-primary pl-3.5 sm:pl-4 py-1.5 sm:py-2 bg-white/5 rounded-r-lg">
            For high throughputs, reduced cycle times &amp; consistent product quality.
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 my-5 sm:my-7">
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 hover:border-primary/50 transition-all hover:bg-white/10 group">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-wider text-primary-glow uppercase mb-1">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> CERTIFIED
              </div>
              <div className="font-display text-xs sm:text-base md:text-lg font-bold text-white group-hover:text-primary-glow transition-colors">
                ISO 9001:2015
              </div>
              <div className="text-[10px] sm:text-xs text-white/60 mt-0.5">Quality Standard</div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 hover:border-primary/50 transition-all hover:bg-white/10 group">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-wider text-primary-glow uppercase mb-1">
                <Factory className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> EXPERIENCE
              </div>
              <div className="font-display text-lg sm:text-xl md:text-2xl font-extrabold text-white group-hover:text-primary-glow transition-colors">
                <AnimatedCounter end={33} suffix="+" />
              </div>
              <div className="text-[10px] sm:text-xs text-white/60 mt-0.5">Years Manufacturing</div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 hover:border-primary/50 transition-all hover:bg-white/10 group">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-wider text-primary-glow uppercase mb-1">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> TRUSTED
              </div>
              <div className="font-display text-lg sm:text-xl md:text-2xl font-extrabold text-white group-hover:text-primary-glow transition-colors">
                <AnimatedCounter end={3000} suffix="+" />
              </div>
              <div className="text-[10px] sm:text-xs text-white/60 mt-0.5">Installations</div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 hover:border-primary/50 transition-all hover:bg-white/10 group">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-wider text-primary-glow uppercase mb-1">
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> GLOBAL REACH
              </div>
              <div className="font-display text-lg sm:text-xl md:text-2xl font-extrabold text-white group-hover:text-primary-glow transition-colors">
                <AnimatedCounter end={25} suffix="+" />
              </div>
              <div className="text-[10px] sm:text-xs text-white/60 mt-0.5">Countries Exported</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
            <a href={PHONE.includes("DUMMY") ? "#" : `tel:${PHONE}`} className="w-full sm:w-auto">
              <Button size="lg" className="bg-primary hover:bg-primary-glow text-primary-foreground gap-2 h-12 sm:h-13 px-6 sm:px-8 text-sm sm:text-base shadow-[var(--shadow-elegant)] w-full sm:w-auto">
                <Phone className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> Call Now: {PHONE}
              </Button>
            </a>
            <a href={WHATSAPP.includes("DUMMY") ? "#" : `https://wa.me/${WHATSAPP.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="bg-white/5 border-white/30 text-white hover:bg-white/10 gap-2 h-12 sm:h-13 px-6 sm:px-8 text-sm sm:text-base w-full sm:w-auto">
                <MessageCircle className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> WhatsApp Enquiry
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    </section>
  );
}

function Opening() {
  return (
    <section className="py-14 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] text-primary mb-3 sm:mb-4">ENGINEERED FOR INDUSTRY</div>
        <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 sm:mb-6">
          Consistent discharge temperature across <span className="text-primary">every single batch.</span>
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Primetech's Heater Cooler Mixers are engineered for PVC dry blend processing, WPC compound mixing,
          masterbatch preparation, and cable compound production. Designed for 24/7 industrial operation with
          consistent discharge temperature control across every batch.
        </p>
      </div>
    </section>
  );
}

function Specs() {
  const rows = [
    ["Capacity Range", "[DUMMY — e.g. 250 kg/hr to 3500 kg/hr]"],
    ["Hot Mixer Volume", "[DUMMY — e.g. 50L to 1500L]"],
    ["Cool Mixer Volume", "[DUMMY — e.g. 150L to 4500L]"],
    ["Motor Power (Hot)", "[DUMMY — e.g. 7.5 kW to 160 kW]"],
    ["Motor Power (Cool)", "[DUMMY — e.g. 3.7 kW to 37 kW]"],
    ["Discharge Temperature", "[DUMMY — e.g. ±3°C consistency]"],
    ["Material of Construction", "[DUMMY — e.g. SS 304 contact parts]"],
    ["Drive System", "[DUMMY — e.g. Direct drive / V-belt]"],
    ["Certification", "ISO 9001:2015"],
  ];
  return (
    <section id="specs" className="py-14 sm:py-20 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="mb-8 sm:mb-12 text-center">
          <div className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] text-primary mb-3 sm:mb-4">TECHNICAL SPECIFICATIONS</div>
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold">Built to precise tolerances.</h2>
        </div>
        <div className="bg-card rounded-xl overflow-hidden shadow-[var(--shadow-card)] border overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="bg-steel text-steel-foreground">
                <th className="text-left p-3.5 sm:p-4 font-display tracking-wide text-xs sm:text-sm">Parameter</th>
                <th className="text-left p-3.5 sm:p-4 font-display tracking-wide text-xs sm:text-sm">Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, v], i) => (
                <tr key={i} className="border-t hover:bg-accent/40 transition-colors">
                  <td className="p-3.5 sm:p-4 font-semibold text-xs sm:text-sm">{k}</td>
                  <td className="p-3.5 sm:p-4 text-xs sm:text-sm text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Applications() {
  const apps = [
    "PVC pipe and fitting manufacturers",
    "WPC board and profile processors",
    "Masterbatch compounders",
    "Cable and wire insulation manufacturers",
    "CPVC and UPVC processors",
    "[DUMMY — any additional application Ruchit wants listed]",
  ];
  return (
    <section id="applications" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-[0.3em] text-primary mb-4">APPLICATIONS</div>
          <h2 className="font-display text-3xl md:text-5xl font-bold">Trusted across processing lines.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {apps.map((a, i) => (
            <div key={i} className="group p-6 bg-card border rounded-lg hover:border-primary hover:shadow-[var(--shadow-card)] transition-all flex items-start gap-4">
              <div className="w-10 h-10 bg-accent flex items-center justify-center rounded shrink-0 group-hover:bg-primary transition-colors">
                <CheckCircle2 className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </div>
              <div className="font-medium pt-1.5">{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Zap, title: "Technical Differentiator", desc: "[DUMMY — specific technical differentiator e.g. \"Discharge temperature maintained within ±3°C across 24-hour continuous operation\"]" },
    { icon: ShieldCheck, title: "Energy Efficiency", desc: "[DUMMY — specific energy claim e.g. \"18% lower energy consumption per tonne vs standard mixers\"]" },
    { icon: Wrench, title: "Genuine Spare Parts", desc: "Genuine spare parts available across India — same day dispatch" },
    { icon: Factory, title: "In-House Facilities", desc: "In-house manufacturing across 3 facilities in Ahmedabad" },
    { icon: Award, title: "Engineering Support", desc: "33 years of application engineering support" },
  ];
  return (
    <section id="why" className="py-20 bg-steel text-steel-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-semibold tracking-[0.3em] text-primary-glow mb-4">WHY PRIMETECH</div>
          <h2 className="font-display text-3xl md:text-5xl font-bold">Built differently. Proven for decades.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div key={i} className="p-7 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg mb-5">
                <it.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{it.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Logos() {
  return (
    <section className="py-16 bg-background border-y">
      <div className="container mx-auto px-6">
        <div className="text-center text-xs font-semibold tracking-[0.3em] text-muted-foreground">
          TRUSTED BY INDIA'S LEADING MANUFACTURERS [DUMMY — CONFIRM WHICH LOGOS APPROVED: POLYCAB / ASTRAL / SINTEX / V-GUARD / MILACRON / OTHERS]
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "What is the lead time for a Heater Cooler Mixer?", a: "[DUMMY — e.g. 4 to 6 weeks from order confirmation]" },
    { q: "Do you offer custom capacity configurations?", a: "[DUMMY — yes/no and details]" },
    { q: "What materials can this mixer process?", a: "PVC, WPC, CPVC, masterbatch, cable compound, and other dry blend formulations." },
    { q: "Is installation support included?", a: "[DUMMY — e.g. Yes, our engineers handle commissioning at your site]" },
    { q: "Are spare parts available after purchase?", a: "[DUMMY — e.g. Full spare parts support with same day dispatch from Ahmedabad]" },
  ];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold tracking-wider text-primary uppercase mb-4">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
            Questions, <span className="text-primary">answered.</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-base md:text-lg">
            Everything you need to know about our specifications, custom options, and after-sales support.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-card shadow-[var(--shadow-card)] border-primary/40 ring-1 ring-primary/20"
                    : "bg-card/70 border-border hover:border-primary/30 hover:bg-card"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full p-6 md:p-7 flex justify-between items-center text-left gap-4 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-md transition-colors ${
                      isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      0{i + 1}
                    </span>
                    <span className={`font-display text-lg md:text-xl font-bold transition-colors ${
                      isOpen ? "text-primary" : "text-foreground"
                    }`}>
                      {f.q}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen ? "bg-primary text-primary-foreground rotate-180" : "bg-muted text-muted-foreground"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-7" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-6 md:px-7 pl-14 md:pl-16">
                    <div className="text-base text-muted-foreground leading-relaxed pt-3 border-t border-border/50">
                      {f.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const [form, setForm] = useState({ name: "", company: "", city: "", phone: "", product: "Heater Cooler Mixer", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please add your name and phone number.");
      return;
    }
    toast.success("Thanks! Our team will call you back within 24 hours.");
    setForm({ name: "", company: "", city: "", phone: "", product: "Heater Cooler Mixer", message: "" });
  };

  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, var(--primary) 0%, transparent 50%)" }} />
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 relative">
        <div className="text-white">
          <div className="text-xs font-semibold tracking-[0.3em] text-primary-glow mb-4">GET IN TOUCH</div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to discuss your mixing requirements?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            📞 {PHONE} &nbsp;&nbsp; 💬 {WHATSAPP} <br className="hidden sm:inline" />
            Or fill the form below and we'll call you back within 24 hours.
          </p>
          <div className="space-y-4">
            <a href={PHONE.includes("DUMMY") ? "#" : `tel:${PHONE}`} className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center"><Phone className="w-5 h-5 text-primary-foreground" /></div>
              <div>
                <div className="text-xs text-white/60">CALL US</div>
                <div className="font-display text-lg">{PHONE}</div>
              </div>
              <ArrowRight className="ml-auto w-5 h-5 text-white/50 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={WHATSAPP.includes("DUMMY") ? "#" : `https://wa.me/${WHATSAPP.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center"><MessageCircle className="w-5 h-5 text-primary-foreground" /></div>
              <div>
                <div className="text-xs text-white/60">WHATSAPP</div>
                <div className="font-display text-lg">{WHATSAPP}</div>
              </div>
              <ArrowRight className="ml-auto w-5 h-5 text-white/50 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={EMAIL.includes("DUMMY") ? "#" : `mailto:${EMAIL}`} className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center"><Mail className="w-5 h-5 text-primary-foreground" /></div>
              <div>
                <div className="text-xs text-white/60">EMAIL</div>
                <div className="font-display text-base">{EMAIL}</div>
              </div>
              <ArrowRight className="ml-auto w-5 h-5 text-white/50 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="bg-white text-foreground p-8 md:p-10 rounded-2xl shadow-[var(--shadow-elegant)]">
          <h3 className="font-display text-2xl font-bold mb-2">Request a callback</h3>
          <p className="text-sm text-muted-foreground mb-6">We'll call you back within 24 hours.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">NAME *</label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} maxLength={100} placeholder="Your full name" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">COMPANY</label>
              <Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} maxLength={120} placeholder="Company name" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">CITY</label>
              <Input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} maxLength={80} placeholder="City" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">PHONE *</label>
              <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} maxLength={20} placeholder="+91 ..." />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">PRODUCT INTEREST</label>
              <Input value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} maxLength={120} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">MESSAGE</label>
              <Textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} maxLength={1000} rows={4} placeholder="Tell us about your application, capacity needs, materials..." />
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full mt-6 bg-primary hover:bg-primary-glow text-primary-foreground gap-2 h-12">
            Send Enquiry <ArrowRight className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-steel text-steel-foreground py-8 border-t border-white/10">
      <div className="container mx-auto px-6 text-center text-xs text-white/50 space-y-2">
        <div>
          <span className="font-display text-sm tracking-wide text-white">PRIMETECH INDUSTRIES</span> · ISO 9001:2015 Certified Manufacturer
        </div>
        <div>
          © {new Date().getFullYear()} Primetech Industries. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
