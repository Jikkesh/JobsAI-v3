import { Navbar } from "@/components/layout/Navbar";
import { JobCard } from "@/components/ui/JobCard";
import { jobs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, X } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    job.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const FilterSection = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Job Type</h3>
        <div className="space-y-3">
          {["Full-time", "Contract", "Internship", "Freelance"].map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox id={type} className="border-white/20 data-[state=checked]:bg-blue-600" />
              <Label htmlFor={type} className="text-gray-300">{type}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Experience Level</h3>
        <div className="space-y-3">
          {["Entry Level", "Mid Level", "Senior", "Lead", "Executive"].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox id={level} className="border-white/20 data-[state=checked]:bg-blue-600" />
              <Label htmlFor={level} className="text-gray-300">{level}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Salary Range</h3>
        <div className="space-y-3">
          {["$50k - $100k", "$100k - $150k", "$150k - $200k", "$200k+"].map((range) => (
            <div key={range} className="flex items-center space-x-2">
              <Checkbox id={range} className="border-white/20 data-[state=checked]:bg-blue-600" />
              <Label htmlFor={range} className="text-gray-300">{range}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar - Desktop */}
          <div className="hidden md:block w-64 shrink-0">
             <div className="sticky top-24 bg-white/5 border border-white/5 rounded-xl p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-xl font-bold text-white">Filters</h2>
                   <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:text-white h-auto p-0">Clear All</Button>
                </div>
                <FilterSection />
             </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Header */}
            <div className="mb-8 bg-white/5 border border-white/5 p-4 rounded-xl flex gap-4 backdrop-blur-sm sticky top-20 z-30 md:static">
               <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for jobs, skills, or companies..." 
                    className="pl-10 bg-black/20 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-blue-500"
                  />
               </div>
               <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="md:hidden border-white/10 text-white">
                       <Filter className="w-4 h-4 mr-2" /> Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-slate-950 border-white/10 text-white">
                     <div className="mt-6">
                        <FilterSection />
                     </div>
                  </SheetContent>
               </Sheet>
            </div>

            {/* Results */}
            <div className="space-y-4">
               <h2 className="text-white font-semibold mb-4">Showing {filteredJobs.length} jobs</h2>
               {filteredJobs.length > 0 ? (
                 <div className="grid grid-cols-1 gap-4">
                   {filteredJobs.map(job => (
                     <JobCard key={job.id} job={job} />
                   ))}
                 </div>
               ) : (
                 <div className="text-center py-20 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-gray-400">No jobs found matching your criteria.</p>
                 </div>
               )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
