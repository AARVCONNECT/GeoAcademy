import { careerOpportunities } from '@/data/courseData';
import { Briefcase, TrendingUp, CheckCircle2 } from 'lucide-react';

const CareersSection = () => {
  const whyOpenSource = [
    'No licensing costs – Free forever',
    'Global community support and regular updates',
    'Industry-standard capabilities matching commercial software',
    'Highly customizable and extensible',
    'Interoperable with all major data formats',
    'Preferred by governments and research institutions worldwide'
  ];

  return (
    <section id="careers" className="bg-muted/30 py-20">
      <div className="section-container">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Career Opportunities
          </h2>
          <p className="text-lg text-muted-foreground">
            QGIS skills open doors to diverse career paths across government, 
            research, consulting, and the private sector.
          </p>
        </div>

        {/* Career Cards */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {careerOpportunities.map((career, idx) => (
            <div 
              key={idx}
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Briefcase className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-center gap-2 rounded-full bg-level-basic/10 px-3 py-1 text-sm font-medium text-level-basic">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {career.salary}
                </div>
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{career.title}</h3>
              <p className="text-sm text-muted-foreground">{career.description}</p>
            </div>
          ))}
        </div>

        {/* Why Open Source GIS */}
        <div className="rounded-xl border border-border bg-card p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-2xl font-bold text-foreground">
                Why Open Source GIS?
              </h3>
              <p className="mb-6 text-muted-foreground">
                Open-source GIS software like QGIS offers powerful capabilities without 
                the financial burden of expensive licenses, making it the preferred choice 
                for organizations of all sizes.
              </p>
              <ul className="space-y-3">
                {whyOpenSource.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-level-basic" />
                    <span className="text-foreground">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center rounded-lg bg-primary p-8 text-primary-foreground">
              <h4 className="mb-4 font-display text-xl font-semibold">
                Who Can Join?
              </h4>
              <ul className="mb-6 space-y-2 text-primary-foreground/90">
                <li>• Students (Geography, Engineering, Environmental Science)</li>
                <li>• Researchers and PhD Scholars</li>
                <li>• Government Officials and Planners</li>
                <li>• NGO and Development Sector Professionals</li>
                <li>• IT Professionals seeking GIS skills</li>
                <li>• Anyone interested in mapping and spatial analysis</li>
              </ul>
              <div className="rounded-lg bg-primary-foreground/10 p-4">
                <p className="text-sm font-medium">
                  <span className="text-accent">Mode:</span> Online / Offline / Hybrid
                </p>
                <p className="mt-1 text-sm text-primary-foreground/80">
                  Flexible learning options to suit your schedule
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
