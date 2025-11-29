import { Sparkles, Twitter, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border backdrop-blur-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/">
              <a className="flex items-center gap-2 group cursor-pointer mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold font-heading tracking-tight text-foreground">
                  JobsAI
                </span>
              </a>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The premium destination for top-tier AI talent and forward-thinking companies.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/search"><a className="hover:text-primary transition-colors">Find Jobs</a></Link></li>
              <li><Link href="/tools"><a className="hover:text-primary transition-colors">AI Tools</a></Link></li>
              <li><Link href="/blog"><a className="hover:text-primary transition-colors">Career Blog</a></Link></li>
              <li><Link href="/post-job"><a className="hover:text-primary transition-colors">Post a Job</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Salary Calculator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Interview Prep</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Resume Review</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">© 2024 JobsAI. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
