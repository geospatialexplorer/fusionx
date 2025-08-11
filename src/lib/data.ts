import type { Course } from "./types";

export const courses: Course[] = [
  {
    id: "gis-fundamentals",
    title: "GIS Fundamentals",
    category: "Beginner",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "gis map",
    description: "An introduction to the core concepts of Geographic Information Systems.",
    longDescription: "This course provides a comprehensive introduction to the fundamental concepts and applications of Geographic Information Systems (GIS). Students will learn about data structures, analysis methods, and cartographic principles for creating professional maps.",
    learningOutcomes: [
      "Understand core GIS concepts and terminology.",
      "Perform basic spatial analysis and data queries.",
      "Create and style maps for effective communication.",
      "Work with vector and raster data models."
    ],
    prerequisites: ["No prior GIS experience required.", "Basic computer literacy."]
  },
  {
    id: "remote-sensing",
    title: "Remote Sensing for Environmental Analysis",
    category: "Intermediate",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "satellite earth",
    description: "Learn to analyze satellite imagery to monitor environmental changes.",
    longDescription: "Explore the theory and application of remote sensing for environmental science. This course covers image acquisition, processing, and interpretation techniques using satellite data to study land use change, vegetation health, and water resources.",
    learningOutcomes: [
      "Understand the principles of electromagnetic radiation and sensors.",
      "Perform image pre-processing, including atmospheric and geometric corrections.",
      "Apply image classification and change detection techniques.",
      "Analyze multi-spectral and hyperspectral data."
    ],
    prerequisites: ["Basic understanding of GIS principles.", "Familiarity with a GIS software (e.g., QGIS, ArcGIS)."]
  },
  {
    id: "web-mapping",
    title: "Interactive Web Mapping with Leaflet",
    category: "Intermediate",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "code map",
    description: "Build dynamic and interactive web maps using JavaScript libraries.",
    longDescription: "This course teaches you how to build beautiful, interactive web maps from scratch. You will learn the fundamentals of web development (HTML, CSS, JavaScript) and use the popular Leaflet.js library to create data-driven maps that can be shared online.",
    learningOutcomes: [
      "Create interactive maps with markers, popups, and polygons.",
      "Add custom base maps and data layers (GeoJSON).",
      "Develop user interface controls for map interaction.",
      "Publish and share web maps online."
    ],
    prerequisites: ["Basic knowledge of HTML, CSS, and JavaScript is helpful but not required."]
  },
  {
    id: "spatial-sql",
    title: "Mastering Spatial SQL with PostGIS",
    category: "Advanced",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "database server",
    description: "Unlock the power of spatial databases for advanced data analysis.",
    longDescription: "Dive deep into spatial databases with PostGIS, the spatial extension for PostgreSQL. Learn to write powerful SQL queries to perform complex spatial operations, optimize performance, and manage large-scale geospatial data efficiently.",
    learningOutcomes: [
      "Design and manage spatial database schemas.",
      "Write advanced spatial queries for analysis and data manipulation.",
      "Understand and use spatial indexes for performance optimization.",
      "Integrate PostGIS with desktop GIS and web applications."
    ],
    prerequisites: ["Strong understanding of SQL.", "Experience with GIS data and concepts."]
  },
    {
    id: "geo-ai",
    title: "GeoAI: AI & Machine Learning for Spatial Problems",
    category: "Advanced",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "artificial intelligence brain",
    description: "Apply cutting-edge AI and machine learning techniques to solve complex spatial challenges.",
    longDescription: "This advanced course bridges the gap between artificial intelligence and GIS. You'll learn to apply machine learning models and deep learning techniques to analyze spatial data, automate feature extraction, and create predictive models for real-world applications.",
    learningOutcomes: [
        "Understand the fundamentals of AI/ML in a geospatial context.",
        "Implement machine learning workflows for spatial data.",
        "Use Python libraries like TensorFlow and Scikit-learn for GeoAI.",
        "Develop and evaluate predictive models for spatial phenomena."
    ],
    prerequisites: ["Strong Python programming skills.", "Experience with GIS and data analysis."]
    }
];
