import jsPDF from 'jspdf';
import { courseData, additionalModules } from '@/data/courseData';

export const generateSyllabusPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  let yPos = 20;

  const addNewPageIfNeeded = (requiredSpace: number = 30) => {
    if (yPos + requiredSpace > 280) {
      doc.addPage();
      yPos = 20;
    }
  };

  const addTitle = (text: string, size: number = 16) => {
    addNewPageIfNeeded(20);
    doc.setFontSize(size);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 70, 50);
    doc.text(text, margin, yPos);
    yPos += size * 0.5 + 4;
  };

  const addSubtitle = (text: string) => {
    addNewPageIfNeeded(15);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(50, 100, 130);
    doc.text(text, margin, yPos);
    yPos += 8;
  };

  const addText = (text: string, indent: number = 0) => {
    addNewPageIfNeeded(10);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    doc.text(lines, margin + indent, yPos);
    yPos += lines.length * 5 + 2;
  };

  const addBullet = (text: string, indent: number = 5) => {
    addNewPageIfNeeded(8);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    const bulletText = `• ${text}`;
    const lines = doc.splitTextToSize(bulletText, contentWidth - indent - 5);
    doc.text(lines, margin + indent, yPos);
    yPos += lines.length * 5 + 1;
  };

  const addSeparator = () => {
    yPos += 3;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 8;
  };

  // ===== COVER PAGE =====
  doc.setFillColor(30, 70, 50);
  doc.rect(0, 0, pageWidth, 60, 'F');
  
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('QGIS Training Academy', pageWidth / 2, 30, { align: 'center' });
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('Professional Open Source GIS Training', pageWidth / 2, 45, { align: 'center' });

  yPos = 80;
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 70, 50);
  doc.text('Complete Course Syllabus', pageWidth / 2, yPos, { align: 'center' });

  yPos = 100;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text('From Beginner to GIS Expert', pageWidth / 2, yPos, { align: 'center' });

  yPos = 130;
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  
  const coverText = [
    'This comprehensive syllabus covers three levels of QGIS training:',
    '',
    '• Basic Level - Foundation Course (40 Hours)',
    '• Intermediate Level - Advanced Analysis (60 Hours)',
    '• Professional Level - Expert GIS Analysis (80 Hours)',
    '',
    'Designed for students, researchers, government staff,',
    'consultants, and GIS professionals.'
  ];
  
  coverText.forEach(line => {
    doc.text(line, pageWidth / 2, yPos, { align: 'center' });
    yPos += 8;
  });

  yPos = 250;
  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.text('Open Source GIS Training Academy', pageWidth / 2, yPos, { align: 'center' });
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, yPos + 8, { align: 'center' });

  // ===== COURSE CONTENT =====
  courseData.forEach((course, courseIndex) => {
    doc.addPage();
    yPos = 20;

    // Course Header
    const levelColors: Record<string, [number, number, number]> = {
      basic: [46, 160, 100],
      intermediate: [50, 130, 180],
      professional: [220, 150, 50]
    };
    
    const color = levelColors[course.level] || [30, 70, 50];
    doc.setFillColor(color[0], color[1], color[2]);
    doc.rect(0, 0, pageWidth, 40, 'F');

    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(`Level ${courseIndex + 1}: ${course.title}`, pageWidth / 2, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(course.subtitle, pageWidth / 2, 32, { align: 'center' });

    yPos = 55;

    // Duration & Overview
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(60, 60, 60);
    doc.text(`Duration: ${course.duration}`, margin, yPos);
    yPos += 10;

    addText(course.overview);
    yPos += 5;

    // Target Audience
    addSubtitle('Target Audience');
    course.targetAudience.forEach(audience => {
      addBullet(audience);
    });
    yPos += 5;

    // Syllabus
    addSeparator();
    addTitle('📌 SYLLABUS', 14);
    
    course.syllabus.forEach((module, idx) => {
      addNewPageIfNeeded(40);
      addSubtitle(`${module.title}`);
      module.topics.forEach(topic => {
        addBullet(topic, 10);
      });
      yPos += 3;
    });

    // Study Materials
    addSeparator();
    addTitle('📖 STUDY MATERIALS', 14);
    
    course.studyMaterials.forEach(material => {
      addNewPageIfNeeded(30);
      addSubtitle(material.category);
      material.items.forEach(item => {
        addBullet(item, 10);
      });
      yPos += 2;
    });

    // Exercises
    addSeparator();
    addTitle('📝 EXERCISE MANUAL', 14);
    
    course.exercises.forEach((exercise, idx) => {
      addNewPageIfNeeded(20);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(50, 100, 130);
      doc.text(exercise.title, margin, yPos);
      yPos += 6;
      addText(exercise.description, 5);
      yPos += 2;
    });

    // Assessment
    addSeparator();
    addTitle('✅ ASSESSMENT STRUCTURE', 14);
    
    course.assessment.forEach(assess => {
      addNewPageIfNeeded(25);
      addSubtitle(assess.type);
      assess.items.forEach(item => {
        addBullet(item, 10);
      });
      yPos += 2;
    });

    // Learning Outcomes
    addSeparator();
    addTitle('🎯 LEARNING OUTCOMES', 14);
    
    course.learningOutcomes.forEach(outcome => {
      addBullet(outcome);
    });
  });

  // ===== ADDITIONAL MODULES =====
  doc.addPage();
  yPos = 20;
  
  addTitle('📊 ADDITIONAL LEARNING MODULES', 18);
  yPos += 5;
  
  additionalModules.forEach(module => {
    addNewPageIfNeeded(20);
    addSubtitle(module.title);
    addText(module.description, 5);
    yPos += 3;
  });

  // ===== FOOTER PAGE =====
  addSeparator();
  yPos += 10;
  addTitle('CERTIFICATION & CAREER PATH', 14);
  
  addText('Upon successful completion of each level, participants receive:');
  addBullet('Industry-recognized completion certificate');
  addBullet('Skill verification for employers');
  addBullet('Portfolio of practical projects');
  addBullet('Access to alumni network');
  
  yPos += 10;
  addText('Career opportunities include: GIS Analyst, Remote Sensing Specialist, Urban Planner, Environmental Consultant, Geospatial Developer, and Government GIS Officer.');

  yPos += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 100, 100);
  doc.text('Training Mode: Online / Offline / Hybrid', margin, yPos);
  yPos += 6;
  doc.text('Contact: training@qgisacademy.edu', margin, yPos);

  // Save PDF
  doc.save('QGIS_Complete_Syllabus.pdf');
};

export const generateStudyMaterialPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  // Cover
  doc.setFillColor(30, 70, 50);
  doc.rect(0, 0, pageWidth, 50, 'F');
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('QGIS Study Material Collection', pageWidth / 2, 30, { align: 'center' });

  yPos = 70;
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  doc.text('Level-wise study guides with concepts, procedures, and reference materials.', pageWidth / 2, yPos, { align: 'center' });

  yPos = 100;
  courseData.forEach((course, idx) => {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 70, 50);
    doc.text(`Level ${idx + 1}: ${course.level.charAt(0).toUpperCase() + course.level.slice(1)}`, margin, yPos);
    yPos += 10;

    course.studyMaterials.forEach(material => {
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(50, 100, 130);
      doc.text(material.category, margin + 5, yPos);
      yPos += 7;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(80, 80, 80);
      material.items.forEach(item => {
        doc.text(`• ${item}`, margin + 10, yPos);
        yPos += 5;
      });
      yPos += 3;
    });
    yPos += 10;

    if (yPos > 250 && idx < courseData.length - 1) {
      doc.addPage();
      yPos = 20;
    }
  });

  doc.save('QGIS_Study_Materials.pdf');
};

export const generateExerciseManualPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  doc.setFillColor(50, 100, 130);
  doc.rect(0, 0, pageWidth, 50, 'F');
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('QGIS Exercise & Practical Manual', pageWidth / 2, 30, { align: 'center' });

  yPos = 70;

  courseData.forEach((course, idx) => {
    if (yPos > 220) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(50, 100, 130);
    doc.text(`${course.title}`, margin, yPos);
    yPos += 12;

    course.exercises.forEach((exercise, exIdx) => {
      if (yPos > 260) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 70, 50);
      doc.text(exercise.title, margin, yPos);
      yPos += 7;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      const lines = doc.splitTextToSize(exercise.description, pageWidth - 2 * margin - 10);
      doc.text(lines, margin + 5, yPos);
      yPos += lines.length * 5 + 8;
    });

    yPos += 10;
  });

  doc.save('QGIS_Exercise_Manual.pdf');
};

export const generateAssessmentRubricPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  doc.setFillColor(220, 150, 50);
  doc.rect(0, 0, pageWidth, 50, 'F');
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Assessment & Evaluation Rubric', pageWidth / 2, 30, { align: 'center' });

  yPos = 70;

  courseData.forEach((course, idx) => {
    if (yPos > 200) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(220, 120, 30);
    doc.text(`${course.title}`, margin, yPos);
    yPos += 12;

    course.assessment.forEach((assess) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 70, 50);
      doc.text(assess.type, margin, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      assess.items.forEach(item => {
        doc.text(`• ${item}`, margin + 5, yPos);
        yPos += 6;
      });
      yPos += 5;
    });

    yPos += 10;
  });

  doc.save('QGIS_Assessment_Rubric.pdf');
};
