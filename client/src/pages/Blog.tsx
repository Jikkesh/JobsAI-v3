import { Navbar } from "@/components/layout/Navbar";
import { blogPosts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import stock1 from "@assets/stock_images/modern_corporate_off_51429502.jpg";
import stock2 from "@assets/stock_images/professional_woman_c_4472ab0c.jpg";
import stock3 from "@assets/stock_images/modern_glass_office__34f16647.jpg";

// Override images with real stock photos for demo
blogPosts[0].image = stock1;
blogPosts[1].image = stock2;
blogPosts[2].image = stock3;

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-4">
            Career Insights & Guides
          </h1>
          <p className="text-muted-foreground text-lg">
            Expert advice on landing your dream AI role, from interview prep to salary negotiation.
          </p>
        </div>

        {/* Featured Post */}
        <Link href={`/blog/${blogPosts[0].id}`}>
          <div className="mb-16 relative group cursor-pointer rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
            <img 
              src={blogPosts[0].image} 
              alt={blogPosts[0].title} 
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 max-w-3xl">
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-4">
                {blogPosts[0].category}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-blue-300 transition-colors">
                {blogPosts[0].title}
              </h2>
              <p className="text-gray-200 text-lg mb-6 line-clamp-2">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-300">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {blogPosts[0].date}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {blogPosts[0].readTime}</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Recent Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <div className="group cursor-pointer flex flex-col h-full">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-4 shadow-md">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-xs font-bold text-primary uppercase tracking-wider">
                       {post.category}
                     </span>
                     <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto">
                    <Button variant="link" className="p-0 text-primary hover:text-primary/80">
                      Read Article <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
