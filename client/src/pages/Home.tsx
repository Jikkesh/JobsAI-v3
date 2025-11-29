import { Navbar } from "@/components/layout/Navbar";
import { JobCard } from "@/components/ui/JobCard";
import { jobs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Globe, Cpu, Code, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_digital_network_background_with_blue_and_purple_neon_lines.png";
import officeBg from "@assets/stock_images/modern_glass_office__34f16647.jpg";

export default function Home() {
  const categories = [
    { name: "Remote", icon: Globe, count: "120+ Jobs" },
    { name: "AI Engineering", icon: Cpu, count: "85+ Jobs" },
    { name: "Software Dev", icon: Code, count: "200+ Jobs" },
    { name: "Data Science", icon: MapPin, count: "60+ Jobs" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/90 dark:bg-background/80 backdrop-blur-[1px] z-10" />
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-20 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-md">
              🚀 The #1 Job Board for AI Careers
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 text-foreground tracking-tight leading-tight">
              Find Your Dream <br />
              <span className="text-gradient">AI & Tech Job</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Connect with top AI companies and startups. Curated opportunities for developers, researchers, and innovators.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto bg-white/80 dark:bg-slate-900/80 border border-border p-2 rounded-2xl backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Job title or keyword..." 
                  className="pl-10 bg-transparent border-none text-foreground placeholder:text-muted-foreground focus-visible:ring-0 h-12 shadow-none"
                />
              </div>
              <div className="h-px sm:h-auto sm:w-px bg-border" />
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Location (e.g. Remote)" 
                  className="pl-10 bg-transparent border-none text-foreground placeholder:text-muted-foreground focus-visible:ring-0 h-12 shadow-none"
                />
              </div>
              <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25">
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 rounded-2xl glass-card hover:shadow-lg transition-all cursor-pointer text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <cat.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Latest Opportunities</h2>
              <p className="text-muted-foreground">Hand-picked jobs from top AI companies</p>
            </div>
            <Button variant="outline" className="hidden sm:flex gap-2 border-border bg-background hover:bg-muted">
              View All Jobs <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
             <Button variant="outline" className="w-full gap-2 border-border bg-background hover:bg-muted">
              View All Jobs <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-20 text-center">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">Trusted by leading AI teams</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Simple text logos for now since we don't have SVGs handy */}
           {["OpenAI", "Anthropic", "DeepMind", "Hugging Face", "NVIDIA"].map((name) => (
             <span key={name} className="text-2xl font-bold font-heading text-foreground">{name}</span>
           ))}
        </div>
      </section>
    </div>
  );
}
