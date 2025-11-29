import { Navbar } from "@/components/layout/Navbar";
import { jobs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, MapPin, DollarSign, CheckCircle, Globe, Share2 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect, useState } from "react";
import { ApplicationModal } from "@/components/ApplicationModal";

export default function JobDetails() {
  const [, params] = useRoute("/jobs/:id");
  const jobId = params?.id ? parseInt(params.id) : 0;
  const job = jobs.find((j) => j.id === jobId);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [jobId]);

  if (!job) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 text-center">
        <h1 className="text-2xl font-bold">Job not found</h1>
        <Link href="/search">
          <Button variant="link">Back to Jobs</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/search">
          <a className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Jobs
          </a>
        </Link>

        {/* Header */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-6 items-center">
              <div className="w-20 h-20 rounded-xl bg-white p-2 shadow-md border border-border flex items-center justify-center overflow-hidden">
                <img 
                  src={job.logo} 
                  alt={job.company} 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold font-heading text-foreground mb-2">{job.title}</h1>
                <div className="flex items-center gap-2 text-lg text-muted-foreground font-medium">
                  {job.company} • <span className="text-primary">{job.location}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-none border-border">
                <Share2 className="w-4 h-4 mr-2" /> Share
              </Button>
              <Button 
                className="flex-1 md:flex-none bg-primary hover:bg-primary/90"
                onClick={() => setIsApplyModalOpen(true)}
              >
                Apply Now
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-border">
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</span>
              <p className="font-semibold text-foreground">{job.location}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground flex items-center gap-2"><DollarSign className="w-4 h-4" /> Salary</span>
              <p className="font-semibold text-green-600 dark:text-green-400">{job.salary}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4" /> Posted</span>
              <p className="font-semibold text-foreground">{job.posted}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground flex items-center gap-2"><Globe className="w-4 h-4" /> Type</span>
              <p className="font-semibold text-foreground">{job.type}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold font-heading mb-4 text-foreground">About the Role</h2>
              <div className="prose prose-gray dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                <p>
                  We are looking for a talented {job.title} to join our team at {job.company}. 
                  In this role, you will be responsible for building the next generation of AI-powered products. 
                  You will work closely with our research and engineering teams to deploy scalable machine learning models.
                </p>
                <p className="mt-4">
                  This is a unique opportunity to work on cutting-edge technology that impacts millions of users. 
                  If you are passionate about AI, distributed systems, and product engineering, we want to hear from you.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold font-heading mb-4 text-foreground">Key Responsibilities</h2>
              <ul className="space-y-3 text-muted-foreground">
                {[
                  "Design and implement scalable AI models and pipelines",
                  "Collaborate with cross-functional teams to define product requirements",
                  "Optimize model performance and latency for production environments",
                  "Write clean, maintainable, and tested code",
                  "Mentor junior engineers and contribute to engineering culture"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold font-heading mb-4 text-foreground">Requirements</h2>
              <ul className="space-y-3 text-muted-foreground">
                {[
                  "Bachelor's or Master's degree in Computer Science or related field",
                  "3+ years of experience in software engineering or machine learning",
                  "Proficiency in Python, PyTorch, or TensorFlow",
                  "Experience with cloud platforms like AWS or GCP",
                  "Strong problem-solving skills and attention to detail"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass-card rounded-xl p-6 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="bg-secondary text-secondary-foreground">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h3 className="font-bold text-foreground mt-8 mb-4">Perks & Benefits</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">💰 Competitive Equity Package</li>
                <li className="flex items-center gap-2">🏥 Premium Health Insurance</li>
                <li className="flex items-center gap-2">🏝 Unlimited PTO</li>
                <li className="flex items-center gap-2">🏠 Remote-First Culture</li>
                <li className="flex items-center gap-2">🎓 Learning Stipend</li>
              </ul>

              <Button 
                className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12"
                onClick={() => setIsApplyModalOpen(true)}
              >
                Apply for this Job
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ApplicationModal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
        jobTitle={job.title}
        companyName={job.company}
      />
    </div>
  );
}
