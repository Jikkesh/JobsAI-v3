import { motion } from "framer-motion";
import { Job } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, DollarSign, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { ApplicationModal } from "@/components/ApplicationModal";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsApplyModalOpen(true);
  };

  return (
    <>
      <Link href={`/jobs/${job.id}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="group relative flex flex-col gap-4 p-6 rounded-xl glass-card hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
        >
          {/* Featured Tag */}
          {job.featured && (
            <div className="absolute -top-1 -right-1">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg text-white shadow-lg">
                FEATURED
              </div>
            </div>
          )}

          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-white p-1.5 shadow-sm border border-border flex items-center justify-center overflow-hidden">
                <img 
                  src={job.logo} 
                  alt={job.company} 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/48?text=" + job.company.charAt(0);
                  }}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{job.company}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              {job.location}
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-green-600 dark:text-green-400" />
              {job.salary}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              {job.posted}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {job.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="bg-secondary/50 border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <Button 
              variant="ghost" 
              className="w-full bg-muted/50 hover:bg-muted text-foreground group-hover:text-primary border border-transparent group-hover:border-primary/20 transition-all flex items-center justify-between group-hover:pl-6"
              onClick={handleApplyClick}
            >
              Apply Now
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </Button>
          </div>
        </motion.div>
      </Link>

      <ApplicationModal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
        jobTitle={job.title}
        companyName={job.company}
      />
    </>
  );
}
