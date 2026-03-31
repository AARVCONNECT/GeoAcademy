import { Button } from '@/components/ui/button';
import { MapPin, BookOpen, Award, Users } from 'lucide-react';

const Hero = () => {
  const stats = [
    { icon: BookOpen, value: '3', label: 'Course Levels' },
    { icon: Users, value: '500+', label: 'Students Trained' },
    { icon: Award, value: '100%', label: 'Job-Ready Skills' },
    { icon: MapPin, value: '10+', label: 'Modules per Level' },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-primary py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <div className="section-container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground">
            <MapPin className="h-4 w-4" />
            <span>Open Source GIS Training Academy</span>
          </div>

          {/* Main Title */}
          <h1 className="mb-6 font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            Professional QGIS Training
            <span className="mt-2 block text-accent">From Beginner to GIS Expert</span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            Master the world's leading open-source GIS software with our comprehensive, 
            industry-oriented training program. Gain job-ready skills through hands-on 
            projects and real-world case studies.
          </p>

          {/* CTA Buttons */}
          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              variant="accent" 
              size="xl" 
              onClick={() => scrollToSection('courses')}
            >
              Explore Courses
            </Button>
            <Button 
              variant="heroOutline" 
              size="xl"
              onClick={() => scrollToSection('resources')}
            >
              Download Syllabus
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="group rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary-foreground/20 hover:bg-primary-foreground/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <stat.icon className="mx-auto mb-3 h-6 w-6 text-accent" />
                <div className="text-2xl font-bold text-primary-foreground md:text-3xl">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
