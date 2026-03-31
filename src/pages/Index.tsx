import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CoursesSection from '@/components/CoursesSection';
import ResourcesSection from '@/components/ResourcesSection';
import CareersSection from '@/components/CareersSection';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <CoursesSection />
        <ResourcesSection />
        <CareersSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
