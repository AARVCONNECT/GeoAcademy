export interface SyllabusItem {
  title: string;
  topics: string[];
}

export interface Exercise {
  title: string;
  description: string;
}

export interface Assessment {
  type: string;
  items: string[];
}

export interface StudyMaterial {
  category: string;
  items: string[];
}

export interface CourseLevel {
  id: string;
  level: 'basic' | 'intermediate' | 'professional';
  title: string;
  subtitle: string;
  duration: string;
  targetAudience: string[];
  overview: string;
  syllabus: SyllabusItem[];
  studyMaterials: StudyMaterial[];
  exercises: Exercise[];
  assessment: Assessment[];
  learningOutcomes: string[];
}

export const courseData: CourseLevel[] = [
  {
    id: 'basic',
    level: 'basic',
    title: 'QGIS Basic Level',
    subtitle: 'Foundation Course for GIS Beginners',
    duration: '40 Hours (2 Weeks)',
    targetAudience: [
      'Beginners with no prior GIS experience',
      'Students from geography, environmental science, or related fields',
      'Non-GIS background learners seeking new skills',
      'Government staff requiring basic mapping skills',
      'Anyone interested in open-source GIS technology'
    ],
    overview: 'This foundational course introduces learners to the world of Geographic Information Systems using QGIS, the leading open-source GIS software. Students will gain hands-on experience with essential GIS concepts, data types, and map creation techniques.',
    syllabus: [
      {
        title: 'Module 1: Introduction to GIS & Open Source GIS',
        topics: [
          'What is GIS and why it matters',
          'History and evolution of GIS technology',
          'Open Source vs Proprietary GIS software',
          'Introduction to QGIS and its ecosystem',
          'Real-world applications of GIS'
        ]
      },
      {
        title: 'Module 2: QGIS Interface & Navigation',
        topics: [
          'Downloading and installing QGIS',
          'Understanding the QGIS interface',
          'Toolbars, panels, and menu navigation',
          'Map canvas navigation (pan, zoom, extent)',
          'Project setup and file management'
        ]
      },
      {
        title: 'Module 3: Coordinate Systems & Projections',
        topics: [
          'Understanding geographic vs projected coordinates',
          'Datum and ellipsoid concepts',
          'Common coordinate systems (WGS84, UTM, local systems)',
          'Setting and transforming CRS in QGIS',
          'On-the-fly projection'
        ]
      },
      {
        title: 'Module 4: Vector Data Fundamentals',
        topics: [
          'Understanding vector data model',
          'Point, Line, and Polygon geometries',
          'Creating and editing vector layers',
          'Basic digitization techniques',
          'Snapping and topology basics'
        ]
      },
      {
        title: 'Module 5: Raster Data Basics',
        topics: [
          'Understanding raster data model',
          'Cell size and resolution concepts',
          'Loading and viewing raster data',
          'Basic raster properties and statistics',
          'Comparing vector and raster data'
        ]
      },
      {
        title: 'Module 6: Attribute Tables & Field Calculator',
        topics: [
          'Working with attribute tables',
          'Adding, editing, and deleting fields',
          'Field types and data formats',
          'Using the Field Calculator',
          'Basic calculations (area, length, geometry)'
        ]
      },
      {
        title: 'Module 7: Basic Map Styling & Symbology',
        topics: [
          'Single symbol styling',
          'Categorized symbology',
          'Graduated symbology',
          'Rule-based styling basics',
          'Labeling features'
        ]
      },
      {
        title: 'Module 8: Simple Map Layout & Export',
        topics: [
          'Introduction to Print Layout',
          'Adding map elements (title, legend, scale bar, north arrow)',
          'Page setup and composition',
          'Exporting maps (PDF, PNG, SVG)',
          'Map design best practices'
        ]
      },
      {
        title: 'Module 9: Data Import & Formats',
        topics: [
          'Importing CSV files with coordinates',
          'Working with Shapefiles',
          'Introduction to GeoPackage format',
          'Importing GPS data (GPX)',
          'Data format conversion'
        ]
      },
      {
        title: 'Module 10: Introduction to OpenStreetMap',
        topics: [
          'What is OpenStreetMap',
          'Accessing OSM data in QGIS',
          'QuickMapServices plugin',
          'Downloading OSM data',
          'Using OSM as base map'
        ]
      }
    ],
    studyMaterials: [
      {
        category: 'Concept Explanations',
        items: [
          'GIS fundamentals explained in simple language',
          'Visual diagrams for spatial concepts',
          'Comparison charts for data types',
          'Workflow illustrations'
        ]
      },
      {
        category: 'Step-by-Step Procedures',
        items: [
          'Detailed instructions with screenshots',
          'Numbered steps for each operation',
          'Keyboard shortcuts and tips',
          'Troubleshooting guides'
        ]
      },
      {
        category: 'Real-World Examples',
        items: [
          'Village boundary mapping case study',
          'Road network analysis example',
          'Land parcel management scenario',
          'Water body inventory project'
        ]
      },
      {
        category: 'Reference Materials',
        items: [
          'GIS terminology glossary',
          'Common beginner mistakes and fixes',
          'Quick reference cards',
          'Recommended resources and readings'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercise 1: Village Boundary Map',
        description: 'Create a complete village boundary map using provided datasets. Learn to load, style, and present geographic boundaries.'
      },
      {
        title: 'Exercise 2: Infrastructure Digitization',
        description: 'Digitize roads, houses, and water bodies from satellite imagery or topographic maps. Practice vector creation and editing.'
      },
      {
        title: 'Exercise 3: Attribute Management',
        description: 'Add descriptive attributes to features and use Field Calculator to compute area and length measurements.'
      },
      {
        title: 'Exercise 4: Thematic Mapping',
        description: 'Apply categorized and graduated symbology to create meaningful thematic maps showing population or land use patterns.'
      },
      {
        title: 'Exercise 5: Print-Ready Map Layout',
        description: 'Prepare a professional A4 printable map layout with all essential map elements following cartographic standards.'
      }
    ],
    assessment: [
      {
        type: 'Multiple Choice Questions (MCQs)',
        items: [
          '30 questions covering theoretical concepts',
          'Topics: GIS fundamentals, data types, coordinate systems',
          'Passing score: 70%'
        ]
      },
      {
        type: 'Practical Task Checklist',
        items: [
          'Interface navigation proficiency',
          'Data loading and basic editing',
          'Symbology application',
          'Map layout creation'
        ]
      },
      {
        type: 'Mini Project: Village Resource Map',
        items: [
          'Create a comprehensive village resource map',
          'Include multiple feature types (roads, buildings, water)',
          'Apply appropriate symbology',
          'Produce print-ready layout',
          'Document methodology used'
        ]
      }
    ],
    learningOutcomes: [
      'Navigate QGIS interface confidently',
      'Understand GIS data types and coordinate systems',
      'Create and edit vector data',
      'Apply basic cartographic styling',
      'Produce professional map layouts'
    ]
  },
  {
    id: 'intermediate',
    level: 'intermediate',
    title: 'QGIS Intermediate Level',
    subtitle: 'Advanced Analysis & Workflows',
    duration: '60 Hours (3 Weeks)',
    targetAudience: [
      'Graduates in geography, planning, or environmental sciences',
      'Researchers requiring spatial analysis skills',
      'Urban and regional planners',
      'GIS operators and technicians',
      'Professionals with basic GIS knowledge'
    ],
    overview: 'Building upon foundational skills, this intermediate course dives deep into spatial analysis, geoprocessing, and advanced data management. Students will master analytical workflows used in real-world planning, research, and decision-making scenarios.',
    syllabus: [
      {
        title: 'Module 1: Advanced Vector Editing',
        topics: [
          'Advanced digitization techniques',
          'Topology checker and fixes',
          'Split, merge, and reshape tools',
          'Multi-part and multi-ring geometries',
          'CAD-style sketching'
        ]
      },
      {
        title: 'Module 2: Spatial Queries & Selections',
        topics: [
          'Select by expression',
          'Select by location',
          'Spatial predicates (intersects, contains, within)',
          'Combining selections',
          'Saving selections as new layers'
        ]
      },
      {
        title: 'Module 3: Geoprocessing Tools',
        topics: [
          'Buffer analysis',
          'Clip, intersect, and union operations',
          'Dissolve and aggregate',
          'Difference and symmetric difference',
          'Processing toolbox navigation'
        ]
      },
      {
        title: 'Module 4: Raster Analysis',
        topics: [
          'Raster reclassification',
          'Clip raster by extent and mask',
          'Raster calculator basics',
          'Mosaic and merge rasters',
          'Raster to vector conversion'
        ]
      },
      {
        title: 'Module 5: DEM & Terrain Analysis',
        topics: [
          'Digital Elevation Model concepts',
          'Slope and aspect calculation',
          'Hillshade generation',
          'Contour extraction',
          'Viewshed analysis'
        ]
      },
      {
        title: 'Module 6: Joins & Relates',
        topics: [
          'Table joins (one-to-one, one-to-many)',
          'Spatial joins',
          'Join by location summary',
          'Relating tables',
          'Virtual layers'
        ]
      },
      {
        title: 'Module 7: GPS & Field Data Integration',
        topics: [
          'Importing GPS waypoints and tracks',
          'GPS data formats (GPX, KML)',
          'Field data collection workflows',
          'QField and mobile GIS integration',
          'Data validation and cleaning'
        ]
      },
      {
        title: 'Module 8: Print Composer – Advanced Layouts',
        topics: [
          'Multi-page layouts',
          'Atlas generation',
          'Map series creation',
          'Inset and overview maps',
          'Advanced legend customization'
        ]
      },
      {
        title: 'Module 9: Plugin Management',
        topics: [
          'Installing and managing plugins',
          'QuickMapServices for basemaps',
          'OpenLayers integration',
          'MMQGIS for geocoding and analysis',
          'Other essential plugins'
        ]
      },
      {
        title: 'Module 10: GeoPackage & PostGIS Introduction',
        topics: [
          'GeoPackage file format benefits',
          'Creating and managing GeoPackages',
          'Introduction to PostGIS',
          'Connecting to spatial databases',
          'Database vs file-based GIS'
        ]
      }
    ],
    studyMaterials: [
      {
        category: 'Analytical Workflows',
        items: [
          'Step-by-step analysis procedures',
          'Decision flowcharts for tool selection',
          'Best practices for spatial analysis',
          'Error checking and validation methods'
        ]
      },
      {
        category: 'Tool-by-Tool Explanation',
        items: [
          'Detailed documentation for each geoprocessing tool',
          'Input/output specifications',
          'Parameter explanations',
          'Performance considerations'
        ]
      },
      {
        category: 'Use-Case Based Learning',
        items: [
          'Flood hazard mapping workflow',
          'Land use/land cover analysis',
          'Transport network assessment',
          'Environmental impact studies'
        ]
      },
      {
        category: 'Decision Support Materials',
        items: [
          'Spatial analysis for planning decisions',
          'Multi-criteria evaluation concepts',
          'Interpretation of analysis results',
          'Reporting and documentation standards'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercise 1: Land Use / Land Cover Mapping',
        description: 'Classify and map land use patterns using satellite imagery and vector overlays. Create a comprehensive LULC map with accuracy assessment.'
      },
      {
        title: 'Exercise 2: Buffer Analysis for Road Planning',
        description: 'Perform multi-ring buffer analysis to identify impact zones for proposed road construction. Analyze affected parcels and structures.'
      },
      {
        title: 'Exercise 3: Site Suitability Analysis',
        description: 'Apply overlay analysis to identify suitable locations for a facility based on multiple criteria such as proximity, slope, and land use.'
      },
      {
        title: 'Exercise 4: DEM-Based Terrain Analysis',
        description: 'Generate slope, aspect, and contour maps from Digital Elevation Model. Create hillshade visualization for terrain interpretation.'
      },
      {
        title: 'Exercise 5: Spatial Query Case Study',
        description: 'Solve a real-world spatial problem using queries and selections. Document the analysis process and present findings.'
      }
    ],
    assessment: [
      {
        type: 'Tool-Based Practical Tests',
        items: [
          'Demonstrate proficiency in geoprocessing tools',
          'Execute analysis workflows within time limit',
          'Proper tool selection for given problems'
        ]
      },
      {
        type: 'Dataset-Driven Exercises',
        items: [
          'Work with provided real-world datasets',
          'Clean and prepare data for analysis',
          'Document data sources and limitations'
        ]
      },
      {
        type: 'Mini Project: Land Suitability Analysis',
        items: [
          'Complete site suitability study',
          'Apply multiple geoprocessing operations',
          'Create professional map outputs',
          'Write analysis methodology report',
          'Present findings with recommendations'
        ]
      }
    ],
    learningOutcomes: [
      'Execute complex spatial analysis workflows',
      'Apply geoprocessing tools effectively',
      'Perform terrain and raster analysis',
      'Integrate field and GPS data',
      'Create atlas and advanced map products'
    ]
  },
  {
    id: 'professional',
    level: 'professional',
    title: 'QGIS Professional Level',
    subtitle: 'Expert GIS Analysis & Automation',
    duration: '80 Hours (4 Weeks)',
    targetAudience: [
      'GIS Analysts and Specialists',
      'Consultants and Project Managers',
      'PhD Scholars and Researchers',
      'Government Technical Officers',
      'Private Sector GIS Professionals'
    ],
    overview: 'This advanced professional course prepares participants for expert-level GIS work including complex modeling, automation, web publishing, and industry-standard project documentation. Ideal for those seeking leadership roles in GIS projects.',
    syllabus: [
      {
        title: 'Module 1: Advanced Spatial Analysis',
        topics: [
          'Spatial statistics and hot spot analysis',
          'Kernel density estimation',
          'Point pattern analysis',
          'Spatial interpolation methods',
          'Cluster and outlier detection'
        ]
      },
      {
        title: 'Module 2: Hydrology & Watershed Modeling',
        topics: [
          'Hydrological concepts in GIS',
          'DEM preprocessing for hydrology',
          'Flow direction and accumulation',
          'Stream network extraction',
          'Watershed delineation and analysis'
        ]
      },
      {
        title: 'Module 3: Network Analysis',
        topics: [
          'Network data model concepts',
          'Building road networks',
          'Shortest path analysis',
          'Service area calculation',
          'Route optimization'
        ]
      },
      {
        title: 'Module 4: Raster Calculator & Multi-Criteria Analysis',
        topics: [
          'Advanced raster calculations',
          'Weighted overlay analysis',
          'Analytical Hierarchy Process (AHP)',
          'Fuzzy overlay methods',
          'Sensitivity analysis'
        ]
      },
      {
        title: 'Module 5: PyQGIS Introduction',
        topics: [
          'Python basics for GIS',
          'QGIS Python console',
          'Accessing layers and features programmatically',
          'Writing simple scripts',
          'Processing algorithms via Python'
        ]
      },
      {
        title: 'Module 6: Automation & Batch Processing',
        topics: [
          'Graphical Modeler introduction',
          'Building processing models',
          'Batch processing tools',
          'Scheduling and automating tasks',
          'Model export and sharing'
        ]
      },
      {
        title: 'Module 7: Integration with PostGIS',
        topics: [
          'PostGIS spatial database setup',
          'Importing data to PostGIS',
          'Spatial SQL queries',
          'Managing multi-user projects',
          'Database-driven GIS workflows'
        ]
      },
      {
        title: 'Module 8: Web GIS Publishing',
        topics: [
          'Introduction to Web GIS concepts',
          'QGIS Server basics',
          'GeoServer overview',
          'WMS, WFS, and WCS services',
          'Leaflet and OpenLayers integration'
        ]
      },
      {
        title: 'Module 9: Accuracy Assessment & Validation',
        topics: [
          'Data quality concepts',
          'Positional accuracy assessment',
          'Thematic accuracy and confusion matrix',
          'Ground truth collection',
          'Quality assurance workflows'
        ]
      },
      {
        title: 'Module 10: GIS Project Documentation Standards',
        topics: [
          'Metadata creation and management',
          'Project documentation templates',
          'Standard operating procedures',
          'Deliverable specifications',
          'Industry and government standards'
        ]
      }
    ],
    studyMaterials: [
      {
        category: 'Industry Workflows',
        items: [
          'Enterprise GIS project management',
          'Client requirement analysis',
          'Quality control procedures',
          'Deliverable preparation standards'
        ]
      },
      {
        category: 'Research-Grade Methodologies',
        items: [
          'Scientific analysis protocols',
          'Statistical validation methods',
          'Peer-review preparation',
          'Publication-ready outputs'
        ]
      },
      {
        category: 'Case Studies',
        items: [
          'Flood risk assessment project',
          'Urban growth modeling study',
          'Groundwater potential mapping',
          'Infrastructure planning analysis'
        ]
      },
      {
        category: 'Standards & Guidelines',
        items: [
          'Government GIS specifications',
          'Consultancy reporting standards',
          'ISO metadata standards',
          'Data sharing protocols'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercise 1: Flood Risk Zoning',
        description: 'Develop a comprehensive flood risk map using DEM, rainfall data, and land use information. Apply weighted overlay and document methodology.'
      },
      {
        title: 'Exercise 2: Multi-Criteria Decision Analysis',
        description: 'Execute a complete MCDA project for site selection using AHP weights and raster overlay. Present results with sensitivity analysis.'
      },
      {
        title: 'Exercise 3: PyQGIS Automation',
        description: 'Write Python scripts to automate repetitive GIS tasks. Develop a batch processing solution for data conversion or analysis.'
      },
      {
        title: 'Exercise 4: Database-Driven GIS Project',
        description: 'Set up a PostGIS database project with multiple users. Implement spatial queries and generate reports from database.'
      },
      {
        title: 'Exercise 5: Complete Project Documentation',
        description: 'Prepare full project documentation including metadata, methodology, quality assessment, and final deliverables.'
      }
    ],
    assessment: [
      {
        type: 'Full Project Evaluation',
        items: [
          'Complete GIS project from inception to delivery',
          'Technical accuracy and methodology',
          'Quality of outputs and documentation',
          'Professional presentation'
        ]
      },
      {
        type: 'Viva-Style Questions',
        items: [
          'Defend methodology choices',
          'Explain analytical decisions',
          'Discuss alternative approaches',
          'Demonstrate problem-solving ability'
        ]
      },
      {
        type: 'Capstone Project: Real-World GIS Solution',
        items: [
          'Identify a real-world problem',
          'Design and execute complete solution',
          'Apply professional documentation standards',
          'Present to evaluation panel',
          'Peer review and feedback incorporation'
        ]
      }
    ],
    learningOutcomes: [
      'Execute complex spatial modeling projects',
      'Automate workflows using PyQGIS',
      'Manage database-driven GIS projects',
      'Publish web-based GIS services',
      'Document projects to industry standards'
    ]
  }
];

export const additionalModules = [
  {
    title: 'QGIS Shortcuts & Productivity Tips',
    description: 'Master keyboard shortcuts and efficiency techniques to speed up your GIS workflow.'
  },
  {
    title: 'Data Sources Reference',
    description: 'Comprehensive guide to accessing data from NRSC, Bhuvan, USGS, OpenStreetMap, and other repositories.'
  },
  {
    title: 'Error Handling & Troubleshooting',
    description: 'Common errors, their causes, and step-by-step solutions for typical QGIS issues.'
  },
  {
    title: 'Interview Questions Bank',
    description: 'Practice questions ranging from beginner to advanced levels for job interviews.'
  },
  {
    title: 'Certification Preparation Guide',
    description: 'Study strategies and practice materials for GIS certification examinations.'
  }
];

export const downloadableDocuments = [
  {
    title: 'QGIS Full Syllabus',
    description: 'Complete curriculum for all three levels with learning objectives and topic breakdown.',
    format: 'PDF',
    icon: 'FileText'
  },
  {
    title: 'Study Material Collection',
    description: 'Level-wise study guides with concepts, procedures, and reference materials.',
    format: 'PDF',
    icon: 'BookOpen'
  },
  {
    title: 'Exercise & Practical Manual',
    description: 'Hands-on exercises with datasets, step-by-step instructions, and expected outcomes.',
    format: 'PDF',
    icon: 'ClipboardList'
  },
  {
    title: 'Trainer Teaching Plan',
    description: 'Session-wise teaching guide for instructors with timing and methodology notes.',
    format: 'PDF',
    icon: 'Users'
  },
  {
    title: 'Student Handbook',
    description: 'Quick reference guide with shortcuts, tips, and frequently asked questions.',
    format: 'PDF',
    icon: 'GraduationCap'
  },
  {
    title: 'Assessment & Evaluation Rubric',
    description: 'Detailed grading criteria and evaluation frameworks for all assessments.',
    format: 'PDF',
    icon: 'Award'
  }
];

export const careerOpportunities = [
  {
    title: 'GIS Analyst',
    description: 'Analyze spatial data to solve problems in urban planning, environment, and business.',
    salary: '₹4-8 LPA'
  },
  {
    title: 'Remote Sensing Specialist',
    description: 'Work with satellite imagery for land use, agriculture, and climate monitoring.',
    salary: '₹5-10 LPA'
  },
  {
    title: 'Urban Planner',
    description: 'Use GIS for city planning, zoning, and infrastructure development projects.',
    salary: '₹6-12 LPA'
  },
  {
    title: 'Environmental Consultant',
    description: 'Apply GIS in environmental impact assessments and conservation projects.',
    salary: '₹5-12 LPA'
  },
  {
    title: 'Geospatial Developer',
    description: 'Build web and mobile GIS applications using open-source technologies.',
    salary: '₹6-15 LPA'
  },
  {
    title: 'Government GIS Officer',
    description: 'Support government departments in mapping, planning, and decision support.',
    salary: '₹4-10 LPA'
  }
];
