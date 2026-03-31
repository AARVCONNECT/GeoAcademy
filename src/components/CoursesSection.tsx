import { courseData } from '@/data/courseData';
import CourseLevelCard from './CourseLevelCard';

const CoursesSection = () => {
  return (
    <section id="courses" className="bg-muted/30 py-20">
      <div className="section-container">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Course Levels
          </h2>
          <p className="text-lg text-muted-foreground">
            Progress from fundamental concepts to expert-level GIS analysis with our 
            structured three-tier curriculum designed for all skill levels.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid gap-8">
          {courseData.map((course) => (
            <CourseLevelCard key={course.id} course={course} />
          ))}
        </div>

        {/* Course Progression Visual */}
        <div className="mt-12 hidden overflow-hidden rounded-xl border border-border bg-card p-8 lg:block">
          <h3 className="mb-6 text-center font-display text-xl font-semibold text-foreground">
            Learning Progression Path
          </h3>
          <div className="flex items-center justify-between">
            {courseData.map((course, idx) => (
              <div key={course.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center text-center">
                  <div 
                    className={`flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white ${
                      course.level === 'basic' ? 'bg-level-basic' :
                      course.level === 'intermediate' ? 'bg-level-intermediate' : 'bg-level-professional'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <h4 className="mt-3 font-semibold text-foreground">
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">{course.duration}</p>
                </div>
                {idx < courseData.length - 1 && (
                  <div className="mx-4 h-1 flex-1 rounded-full bg-gradient-to-r from-level-basic via-level-intermediate to-level-professional" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
