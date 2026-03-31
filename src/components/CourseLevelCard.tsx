import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Users, 
  BookOpen, 
  CheckCircle2,
  Target 
} from 'lucide-react';
import { CourseLevel } from '@/data/courseData';

interface CourseLevelCardProps {
  course: CourseLevel;
}

const CourseLevelCard = ({ course }: CourseLevelCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const levelColors = {
    basic: 'level-badge-basic',
    intermediate: 'level-badge-intermediate',
    professional: 'level-badge-professional'
  };

  const levelGradients = {
    basic: 'bg-gradient-to-br from-level-basic/10 via-transparent to-transparent',
    intermediate: 'bg-gradient-to-br from-level-intermediate/10 via-transparent to-transparent',
    professional: 'bg-gradient-to-br from-level-professional/10 via-transparent to-transparent'
  };

  const buttonVariants = {
    basic: 'levelBasic' as const,
    intermediate: 'levelIntermediate' as const,
    professional: 'levelProfessional' as const
  };

  return (
    <Card className={`card-hover overflow-hidden border-2 ${isExpanded ? 'border-primary/30' : 'border-transparent'}`}>
      <CardHeader className={`pb-4 ${levelGradients[course.level]}`}>
        <div className="flex items-start justify-between">
          <div>
            <Badge className={`mb-3 ${levelColors[course.level]}`}>
              {course.level.charAt(0).toUpperCase() + course.level.slice(1)} Level
            </Badge>
            <h3 className="font-display text-2xl font-bold text-foreground">
              {course.title}
            </h3>
            <p className="mt-1 text-muted-foreground">{course.subtitle}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            <span>{course.syllabus.length} Modules</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{course.targetAudience.length} Target Groups</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="mb-4 text-muted-foreground">{course.overview}</p>

        {/* Learning Outcomes Preview */}
        <div className="mb-4">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Target className="h-4 w-4 text-primary" />
            Key Learning Outcomes
          </h4>
          <ul className="grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
            {course.learningOutcomes.slice(0, 4).map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-level-basic" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expand/Collapse Button */}
        <Button
          variant="ghost"
          className="w-full justify-between"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span>{isExpanded ? 'Show Less' : 'View Full Details'}</span>
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-6 animate-fade-in space-y-8 border-t border-border pt-6">
            {/* Target Audience */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
                <Users className="h-5 w-5 text-secondary" />
                Target Audience
              </h4>
              <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {course.targetAudience.map((audience, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus */}
            <div>
              <h4 className="mb-3 font-semibold text-foreground">📌 Syllabus</h4>
              <div className="space-y-3">
                {course.syllabus.map((module, idx) => (
                  <details key={idx} className="group rounded-lg border border-border bg-muted/30">
                    <summary className="flex cursor-pointer items-center justify-between p-3 text-sm font-medium text-foreground hover:bg-muted/50">
                      <span>{module.title}</span>
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="space-y-1 border-t border-border p-3 text-sm text-muted-foreground">
                      {module.topics.map((topic, topicIdx) => (
                        <li key={topicIdx} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>

            {/* Study Materials */}
            <div>
              <h4 className="mb-3 font-semibold text-foreground">📖 Study Materials</h4>
              <div className="grid gap-4 sm:grid-cols-2">
                {course.studyMaterials.map((material, idx) => (
                  <div key={idx} className="rounded-lg border border-border bg-card p-4">
                    <h5 className="mb-2 text-sm font-semibold text-foreground">{material.category}</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {material.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Exercises */}
            <div>
              <h4 className="mb-3 font-semibold text-foreground">📝 Exercise Manual</h4>
              <div className="space-y-3">
                {course.exercises.map((exercise, idx) => (
                  <div key={idx} className="rounded-lg border border-border bg-muted/30 p-4">
                    <h5 className="mb-1 text-sm font-semibold text-foreground">{exercise.title}</h5>
                    <p className="text-sm text-muted-foreground">{exercise.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment */}
            <div>
              <h4 className="mb-3 font-semibold text-foreground">✅ Assessment Structure</h4>
              <div className="grid gap-4 sm:grid-cols-3">
                {course.assessment.map((assess, idx) => (
                  <div key={idx} className="rounded-lg border border-border bg-card p-4">
                    <h5 className="mb-2 text-sm font-semibold text-foreground">{assess.type}</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {assess.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-level-basic" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Enroll CTA */}
            <div className="flex justify-center pt-4">
              <Button variant={buttonVariants[course.level]} size="lg">
                Enroll in {course.level.charAt(0).toUpperCase() + course.level.slice(1)} Course
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CourseLevelCard;
