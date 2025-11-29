import { motion } from "framer-motion";
import { Job } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, DollarSign, ArrowRight } from "lucide-react";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col gap-4 p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/5"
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
          <div className="w-12 h-12 rounded-lg bg-white p-1.5 shadow-md flex items-center justify-center overflow-hidden">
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
            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
              {job.title}
            </h3>
            <p className="text-sm text-gray-400 font-medium">{job.company}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-sm text-gray-400">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-blue-400" />
          {job.location}
        </div>
        <div className="flex items-center gap-1.5">
          <DollarSign className="w-4 h-4 text-green-400" />
          {job.salary}
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-purple-400" />
          {job.posted}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        {job.tags.map((tag) => (
          <Badge 
            key={tag} 
            variant="outline" 
            className="bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-auto pt-4">
        <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/10 group-hover:border-blue-500/30 transition-all flex items-center justify-between group-hover:pl-6">
          Apply Now
          <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
        </Button>
      </div>
    </motion.div>
  );
}
