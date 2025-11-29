import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Upload, FileText, Sparkles, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  companyName: string;
}

export function ApplicationModal({ isOpen, onClose, jobTitle, companyName }: ApplicationModalProps) {
  const [step, setStep] = useState(1);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsScore, setAtsScore] = useState(0);
  const { toast } = useToast();

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const nextStep = () => {
    if (step === 2) {
      // Simulate ATS Analysis
      setIsAnalyzing(true);
      setStep(3);
      
      // Mock analysis delay
      setTimeout(() => {
        const randomScore = Math.floor(Math.random() * (85 - 60 + 1)) + 60; // Score between 60-85
        setAtsScore(randomScore);
        setIsAnalyzing(false);
      }, 2000);
    } else {
      setStep(step + 1);
    }
  };

  const handleEnhanceResume = () => {
    toast({
      title: "Opening Resume Builder",
      description: "Redirecting to our AI Resume Enhancer...",
    });
    // In a real app, this would navigate to the tool
  };

  const handleSubmit = () => {
    toast({
      title: "Application Submitted!",
      description: `You have successfully applied to ${companyName}.`,
    });
    onClose();
    setStep(1);
    setResumeFile(null);
    setAtsScore(0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden gap-0 bg-background border-border">
        {/* Header with Progress */}
        <div className="p-6 border-b border-border bg-muted/30">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">Apply for {jobTitle}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {companyName} • Step {step} of {totalSteps}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <div className="p-6 min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Resume Upload */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">Upload Resume</h3>
                  <p className="text-sm text-muted-foreground">Upload your CV to get started. We support PDF, DOCX.</p>
                </div>

                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted/30 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx" 
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Upload className="w-6 h-6" />
                    </div>
                    {resumeFile ? (
                      <div className="text-primary font-medium flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        {resumeFile.name}
                      </div>
                    ) : (
                      <>
                        <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, DOCX up to 10MB</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input placeholder="jane@example.com" />
                </div>
              </motion.div>
            )}

            {/* STEP 2: Screening Questions */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">Screening Questions</h3>
                  <p className="text-sm text-muted-foreground">Please answer a few questions from the hiring team.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Why do you want to work at {companyName}?</Label>
                    <Textarea placeholder="I've always admired..." className="min-h-[80px]" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>How many years of experience do you have with AI/ML?</Label>
                    <Input type="number" placeholder="e.g. 3" />
                  </div>

                  <div className="space-y-2">
                    <Label>Are you authorized to work in the job location?</Label>
                    <div className="flex gap-4 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="auth" className="accent-primary" />
                        <span className="text-sm">Yes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="auth" className="accent-primary" />
                        <span className="text-sm">No</span>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: ATS Score & Enhance */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {isAnalyzing ? (
                   <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4">
                     <Loader2 className="w-12 h-12 text-primary animate-spin" />
                     <div>
                       <h3 className="text-lg font-bold text-foreground">Analyzing Resume...</h3>
                       <p className="text-muted-foreground">Scanning against job description for ATS compatibility.</p>
                     </div>
                   </div>
                ) : (
                  <>
                    <div className="text-center space-y-2">
                      <h3 className="text-xl font-bold text-foreground">Resume Analysis Complete</h3>
                      <p className="text-muted-foreground">Here is how your resume scores against this job description.</p>
                    </div>

                    <div className="flex items-center justify-center py-6">
                       <div className="relative w-40 h-40 flex items-center justify-center rounded-full border-8 border-muted">
                          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                            <circle 
                              cx="50" cy="50" r="46" 
                              fill="none" 
                              stroke="currentColor" 
                              strokeWidth="8"
                              className={atsScore > 80 ? "text-green-500" : atsScore > 60 ? "text-yellow-500" : "text-red-500"}
                              strokeDasharray={`${atsScore * 2.89} 289`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="text-center">
                             <span className={`text-4xl font-bold ${atsScore > 80 ? "text-green-500" : atsScore > 60 ? "text-yellow-500" : "text-red-500"}`}>
                               {atsScore}%
                             </span>
                             <p className="text-xs text-muted-foreground font-medium uppercase mt-1">ATS Score</p>
                          </div>
                       </div>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 flex gap-4 items-start">
                       <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                       <div className="space-y-1">
                         <h4 className="font-bold text-blue-600 dark:text-blue-400">Improve Your Chances</h4>
                         <p className="text-sm text-muted-foreground">
                           Your resume is missing key keywords like "PyTorch" and "System Design". 
                           Use our AI Resume Tailor to boost your score to 95%+.
                         </p>
                       </div>
                    </div>

                    <Button 
                      onClick={handleEnhanceResume}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-none h-12 font-bold shadow-lg animate-pulse"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Tailor Resume with AI
                    </Button>
                  </>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        <DialogFooter className="p-6 border-t border-border bg-muted/30">
          {step === 1 && (
            <Button onClick={nextStep} disabled={!resumeFile} className="w-full sm:w-auto">
              Next: Questions <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {step === 2 && (
            <Button onClick={nextStep} className="w-full sm:w-auto">
              Next: Review <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {step === 3 && !isAnalyzing && (
            <div className="flex gap-3 w-full">
              <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
              <Button onClick={handleSubmit} className="flex-1 bg-primary hover:bg-primary/90">
                Submit Application
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
