import { Button } from '@/components/ui/button';
import { CheckCircle2, Award, BookOpen, Users, Globe } from 'lucide-react';

const AboutSection = () => {
  const toolsCovered = [
    'QGIS Desktop (Latest LTR)',
    'Processing Toolbox & Algorithms',
    'Print Layout & Map Composer',
    'Field Calculator & Expressions',
    'Graphical Modeler',
    'PyQGIS Console',
    'Essential Plugins (QuickMapServices, MMQGIS, etc.)',
    'PostGIS & Spatial Databases',
    'QGIS Server Basics'
  ];

  const certificationBenefits = [
    'Industry-recognized completion certificate',
    'Skill verification for employers',
    'Portfolio of practical projects',
    'LinkedIn credential display',
    'Access to alumni network'
  ];

  return (
    <section id="about" className="bg-background py-20">
      <div className="section-container">
        {/* About the Course */}
        <div className="mx-auto mb-16 max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
              About the Training Program
            </h2>
            <p className="text-lg text-muted-foreground">
              Our comprehensive QGIS training program is designed by industry experts 
              and academic professionals to deliver job-ready skills through hands-on learning.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Tools Covered */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20">
                  <BookOpen className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Tools & Software Covered
                </h3>
              </div>
              <ul className="space-y-2">
                {toolsCovered.map((tool, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certification */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Certification Benefits
                </h3>
              </div>
              <ul className="space-y-2">
                {certificationBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-muted/30 p-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mb-2 font-semibold text-foreground">Academically Sound</h3>
            <p className="text-sm text-muted-foreground">
              Curriculum developed following academic standards with proper 
              pedagogical progression from basics to advanced concepts.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
              <Users className="h-7 w-7 text-secondary" />
            </div>
            <h3 className="mb-2 font-semibold text-foreground">Industry-Oriented</h3>
            <p className="text-sm text-muted-foreground">
              Real-world case studies and exercises based on actual 
              industry requirements and workflows.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
              <Globe className="h-7 w-7 text-accent" />
            </div>
            <h3 className="mb-2 font-semibold text-foreground">Job-Ready Skills</h3>
            <p className="text-sm text-muted-foreground">
              Practical training focused on skills employers actively 
              seek in GIS professionals.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-xl bg-primary p-8 text-center md:p-12">
          <h3 className="mb-4 font-display text-2xl font-bold text-primary-foreground md:text-3xl">
            Ready to Start Your GIS Journey?
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-primary-foreground/80">
            Join thousands of learners who have transformed their careers with 
            professional QGIS training. Enroll today and take the first step 
            towards becoming a GIS expert.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="accent" size="xl">
              Enroll Now
            </Button>
            <Button variant="heroOutline" size="xl">
              Request Information
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
