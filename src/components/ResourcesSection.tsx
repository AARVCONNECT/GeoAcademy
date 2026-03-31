import { Button } from '@/components/ui/button';
import { downloadableDocuments, additionalModules } from '@/data/courseData';
import { 
  generateSyllabusPDF, 
  generateStudyMaterialPDF, 
  generateExerciseManualPDF,
  generateAssessmentRubricPDF 
} from '@/utils/generateSyllabusPDF';
import { 
  FileText, 
  BookOpen, 
  ClipboardList, 
  Users, 
  GraduationCap, 
  Award,
  Download,
  Lightbulb
} from 'lucide-react';
import { toast } from 'sonner';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  BookOpen,
  ClipboardList,
  Users,
  GraduationCap,
  Award,
};

const ResourcesSection = () => {
  const handleDownload = (docTitle: string) => {
    try {
      switch (docTitle) {
        case 'QGIS Full Syllabus':
          generateSyllabusPDF();
          toast.success('Syllabus PDF downloaded successfully!');
          break;
        case 'Study Material Collection':
          generateStudyMaterialPDF();
          toast.success('Study Materials PDF downloaded successfully!');
          break;
        case 'Exercise & Practical Manual':
          generateExerciseManualPDF();
          toast.success('Exercise Manual PDF downloaded successfully!');
          break;
        case 'Assessment & Evaluation Rubric':
          generateAssessmentRubricPDF();
          toast.success('Assessment Rubric PDF downloaded successfully!');
          break;
        case 'Trainer Teaching Plan':
          generateSyllabusPDF(); // Uses full syllabus for trainers
          toast.success('Trainer Teaching Plan PDF downloaded!');
          break;
        case 'Student Handbook':
          generateStudyMaterialPDF(); // Student version
          toast.success('Student Handbook PDF downloaded!');
          break;
        default:
          generateSyllabusPDF();
          toast.success('PDF downloaded successfully!');
      }
    } catch (error) {
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <section id="resources" className="bg-background py-20">
      <div className="section-container">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Downloadable Resources
          </h2>
          <p className="text-lg text-muted-foreground">
            Access comprehensive learning materials, teaching guides, and assessment 
            frameworks ready for website upload, LMS integration, and print.
          </p>
        </div>

        {/* Document Cards */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {downloadableDocuments.map((doc, idx) => {
            const IconComponent = iconMap[doc.icon] || FileText;
            return (
              <div 
                key={idx} 
                className="document-card group"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                    {doc.format}
                  </span>
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{doc.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{doc.description}</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full gap-2 group-hover:bg-primary group-hover:text-primary-foreground"
                  onClick={() => handleDownload(doc.title)}
                >
                  <Download className="h-4 w-4" />
                  Download {doc.format}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Additional Modules */}
        <div className="rounded-xl border border-border bg-muted/30 p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
              <Lightbulb className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                Additional Learning Modules
              </h3>
              <p className="text-sm text-muted-foreground">
                Supplementary resources to enhance your QGIS expertise
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {additionalModules.map((module, idx) => (
              <div 
                key={idx} 
                className="rounded-lg border border-border bg-card p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-md"
              >
                <h4 className="mb-2 font-medium text-foreground">{module.title}</h4>
                <p className="text-sm text-muted-foreground">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
