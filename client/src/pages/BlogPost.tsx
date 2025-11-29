import { Navbar } from "@/components/layout/Navbar";
import { blogPosts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Facebook, User, Tag, ChevronRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:id");
  const postId = params?.id ? parseInt(params.id) : 0;
  const post = blogPosts.find((p) => p.id === postId);

  const relatedPosts = blogPosts
    .filter(p => p.id !== postId)
    .slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postId]);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link href="/blog">
          <Button variant="link">Back to Blog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/blog">
          <a className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Articles
          </a>
        </Link>

        <header className="mb-12 text-center">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full mb-6">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm">
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readTime}</span>
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> By Sarah Jenkins</span>
          </div>
        </header>

        <div className="relative aspect-video rounded-2xl overflow-hidden mb-12 shadow-2xl">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Social Share Sidebar */}
          <div className="hidden lg:block col-span-1">
            <div className="sticky top-32 flex flex-col gap-4">
              <Button variant="outline" size="icon" className="rounded-full border-border hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-border hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-border hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-border hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-1 lg:col-span-10">
            
            {/* Key Takeaways Box */}
            <div className="bg-secondary/30 border-l-4 border-primary p-6 mb-8 rounded-r-xl">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Tag className="w-5 h-5 text-primary" /> Key Takeaways
              </h3>
              <ul className="space-y-2 text-muted-foreground text-sm list-disc ml-4">
                <li>Understanding the core requirements for modern AI roles.</li>
                <li>Technical interview preparation strategies that work.</li>
                <li>Why soft skills are becoming increasingly important in AI.</li>
              </ul>
            </div>

            <div className="prose prose-lg prose-gray dark:prose-invert max-w-none leading-loose">
              <p className="lead text-xl text-muted-foreground mb-8">
                {post.excerpt} This article explores the critical skills and strategies needed to succeed in the rapidly evolving field of Artificial Intelligence.
              </p>
              
              <h2>The Current Landscape</h2>
              <p>
                The demand for AI professionals has skyrocketed in recent years. Companies across all sectors—from healthcare to finance—are integrating machine learning into their core products. 
                However, the bar for entry has also raised. It's no longer enough to just know Python; you need to understand system design, scalability, and the ethical implications of the models you build.
              </p>

              <h3>Key Skills to Master</h3>
              <ul>
                <li><strong>Deep Learning Frameworks:</strong> Mastery of PyTorch or TensorFlow is non-negotiable.</li>
                <li><strong>MLOps:</strong> Understanding how to deploy, monitor, and maintain models in production.</li>
                <li><strong>Data Engineering:</strong> The ability to build robust data pipelines.</li>
              </ul>

              <h2>Preparing for the Interview</h2>
              <p>
                Technical interviews for AI roles often consist of three parts: coding, ML theory, and system design. 
                Practice coding problems on LeetCode, but don't neglect the theoretical foundations. Be prepared to derive backpropagation or explain the architecture of a Transformer model from scratch.
              </p>

              <blockquote>
                "The best way to predict the future is to invent it." - Alan Kay
              </blockquote>

              <p>
                Start building projects today. Contribute to open source. Write about what you learn. The community values builders and communicators.
              </p>
            </div>
            
            <div className="mt-12 p-6 bg-card rounded-xl border border-border flex items-center gap-4">
               <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
                 <img src="https://i.pravatar.cc/150?u=sarah" alt="Author" className="w-full h-full object-cover" />
               </div>
               <div>
                 <h4 className="font-bold text-foreground">Sarah Jenkins</h4>
                 <p className="text-sm text-muted-foreground">Senior AI Researcher & Technical Writer</p>
                 <p className="text-xs text-primary mt-1 cursor-pointer hover:underline">View Profile</p>
               </div>
            </div>

            <div className="mt-12 pt-12 border-t border-border">
              <h3 className="text-2xl font-bold font-heading mb-6 text-foreground">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map(post => (
                  <Link key={post.id} href={`/blog/${post.id}`}>
                    <div className="group cursor-pointer rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all bg-card">
                      <div className="aspect-video overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                        <span className="text-xs font-bold text-primary uppercase mb-2 block">{post.category}</span>
                        <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{post.title}</h4>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
