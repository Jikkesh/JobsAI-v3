import { Navbar } from "@/components/layout/Navbar";
import { tools } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-4">
             AI Tools for Job Seekers
           </h1>
           <p className="text-xl text-muted-foreground">
             Supercharge your job search with our suite of AI-powered tools designed to help you land your dream role faster.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, idx) => (
            <motion.div 
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-card p-8 rounded-2xl hover:shadow-2xl hover:shadow-primary/5 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <tool.icon className="w-7 h-7 text-primary" />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-foreground">{tool.name}</h3>
                <Badge variant="secondary" className={`
                  ${tool.status === 'Live' ? 'bg-green-500/10 text-green-500' : ''}
                  ${tool.status === 'Beta' ? 'bg-blue-500/10 text-blue-500' : ''}
                  ${tool.status === 'Coming Soon' ? 'bg-gray-500/10 text-gray-500' : ''}
                `}>
                  {tool.status}
                </Badge>
              </div>
              
              <p className="text-muted-foreground mb-8 h-12">
                {tool.description}
              </p>

              <Button variant="outline" className="w-full border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                {tool.status === 'Coming Soon' ? 'Notify Me' : 'Try Now'}
                {tool.status !== 'Coming Soon' && <ArrowUpRight className="w-4 h-4 ml-2" />}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-20 p-12 rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
           <div className="relative z-10">
             <Sparkles className="w-12 h-12 text-yellow-300 mx-auto mb-6" />
             <h2 className="text-3xl font-bold text-white mb-4">More Tools Coming Soon</h2>
             <p className="text-blue-100 max-w-xl mx-auto mb-8">
               We're constantly building new tools to give you the edge in your job search. Subscribe to get early access.
             </p>
             <div className="flex max-w-md mx-auto gap-2">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="flex-1 bg-white/20 border border-white/30 placeholder:text-white/60 rounded-lg px-4 text-white focus:outline-none focus:border-white"
               />
               <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">Subscribe</Button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
