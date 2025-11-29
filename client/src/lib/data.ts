import { Briefcase, Code, Cpu, Globe, Laptop, Server, Sparkles, Zap, FileText, MessageSquare, PenTool } from "lucide-react";

export interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string; // Full-time, Contract
  salary: string;
  tags: string[];
  posted: string;
  category: string;
  featured?: boolean;
}

export interface Tool {
  id: number;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  status: "Live" | "Beta" | "Coming Soon";
  category: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export const jobs: Job[] = [
  {
    id: 1,
    title: "Senior AI Research Scientist",
    company: "Anthropic",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg", 
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$200k - $350k",
    tags: ["Remote", "Research", "LLM"],
    posted: "2 days ago",
    category: "AI",
    featured: true
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    company: "OpenAI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    location: "Remote",
    type: "Full-time",
    salary: "$180k - $300k",
    tags: ["Remote", "Python", "PyTorch"],
    posted: "4 hours ago",
    category: "AI",
    featured: true
  },
  {
    id: 3,
    title: "Frontend Developer (AI Tools)",
    company: "Vercel",
    logo: "https://assets.vercel.com/image/upload/front/favicon/vercel/180x180.png",
    location: "Remote",
    type: "Full-time",
    salary: "$140k - $220k",
    tags: ["Remote", "React", "Next.js"],
    posted: "1 day ago",
    category: "Engineering",
    featured: true
  },
  {
    id: 4,
    title: "AI Product Manager",
    company: "Perplexity",
    logo: "https://seeklogo.com/images/P/perplexity-ai-logo-1312731643-seeklogo.com.png",
    location: "New York, NY",
    type: "Full-time",
    salary: "$160k - $240k",
    tags: ["Product", "Strategy"],
    posted: "3 days ago",
    category: "Product"
  },
  {
    id: 5,
    title: "Computer Vision Engineer",
    company: "Tesla",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$150k - $280k",
    tags: ["On-site", "C++", "Vision"],
    posted: "5 days ago",
    category: "AI"
  },
  {
    id: 6,
    title: "Data Scientist",
    company: "Databricks",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Databricks_Logo.png",
    location: "Remote",
    type: "Full-time",
    salary: "$140k - $210k",
    tags: ["Remote", "Spark", "Big Data"],
    posted: "1 week ago",
    category: "Data"
  },
  {
    id: 7,
    title: "AI Ethics Researcher",
    company: "Hugging Face",
    logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
    location: "Remote",
    type: "Contract",
    salary: "$100k - $150k",
    tags: ["Remote", "Ethics", "Research"],
    posted: "2 days ago",
    category: "Research"
  },
  {
    id: 8,
    title: "Junior ML Engineer",
    company: "Scale AI",
    logo: "https://seeklogo.com/images/S/scale-ai-logo-883232D697-seeklogo.com.png",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    tags: ["Junior", "Python", "Entry Level"],
    posted: "6 hours ago",
    category: "AI"
  }
];

export const tools: Tool[] = [
  {
    id: 1,
    name: "ATS Beater",
    description: "Optimize your resume to pass Applicant Tracking Systems with 99% success rate.",
    icon: FileText,
    status: "Live",
    category: "Resume"
  },
  {
    id: 2,
    name: "AI Interview Coach",
    description: "Practice mock interviews with a realistic AI avatar that gives real-time feedback.",
    icon: MessageSquare,
    status: "Beta",
    category: "Interview"
  },
  {
    id: 3,
    name: "Cover Letter Gen",
    description: "Generate personalized cover letters for any job description in seconds.",
    icon: PenTool,
    status: "Coming Soon",
    category: "Writing"
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "How to Ace Your AI Engineering Interview in 2024",
    excerpt: "The definitive guide to cracking technical rounds at top AI companies.",
    category: "Interview Prep",
    date: "Nov 28, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Top 10 Remote AI Companies Hiring Now",
    excerpt: "A curated list of companies building the future of AI with remote-first cultures.",
    category: "Industry Trends",
    date: "Nov 25, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Data Scientist vs Machine Learning Engineer: Which Path?",
    excerpt: "Breaking down the key differences in skills, salary, and career trajectory.",
    category: "Career Advice",
    date: "Nov 20, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop"
  }
];
