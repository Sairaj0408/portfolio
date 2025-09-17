import ClubsConnectImg from './assets/clubsconnect.jpg';
import TrafficSignImg from './assets/traffic-sign-project.png';

// Resume data in JSON format
export const portfolioData = {
  // Personal Information
  personal: {
    name: "Sairaj Mengal",
    tagline: "Computer Engineering Student | MERN Stack Developer",
    email: "sairajmengal@gmail.com",
    phone: "+91 9309896569",
    location: "Pune, Maharashtra",
    profileImage: "/profile.jpg",
    resume: "/resume.pdf"
  },

  // Social Media Links
  social: {
    linkedin: "https://linkedin.com/in/sairaj-mengal",
    github: "https://github.com/Sairaj0408",
    twitter: "https://twitter.com/sairaj_mengal",
    portfolio: "https://sairajmengal.com"
  },

  // About Me Section
  about: {
    description: "Computer Engineering student passionate about full-stack development with expertise in MERN stack. I enjoy building scalable web applications and solving complex problems through innovative technology solutions.",
    education: "BTech in Computer Science from VIIT, Pune",
    careerGoals: "Looking to contribute to innovative projects as a full-stack developer and grow expertise in modern web technologies"
  },

  // Skills Section
  skills: {
    technical: [
      "C",
      "C++",
      "Java",
      "Python",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST APIs",
      "Socket.io",
      "CNN",
      "OpenCV",
      "TensorFlow"
    ],
    tools: [
      "VS Code",
      "Git & GitHub",
      "Microsoft Power BI",
      "Postman",
      "MongoDB Compass",
      "Chrome DevTools"
    ],
    concepts: [
      "Object-Oriented Programming (OOP)",
      "Database Management",
      "Computer Networks",
      "Operating Systems",
      "Machine Learning",
      "Data Analysis"
    ]
  },

  // Projects Section
  projects: [
    {
      id: 1,
      title: "ClubsConnect",
      description: "College Club Management Platform designed to streamline club management, event organization, and alumni engagement with real-time features.",
      technologies: ["MERN Stack", "Socket.io", "MongoDB", "Express.js", "React.js", "Node.js"],
      liveLink: "https://clubsconnect-demo.com",
      githubLink: "https://github.com/Sairaj0408/clubsconnect",
      image: ClubsConnectImg,
      features: [
        "Event management system for scheduling and tracking participation",
        "Admin analytics dashboard to monitor club growth and engagement",
        "Real-time communication between club members"
      ]
    },
    {
      id: 2,
      title: "Real-Time Traffic Sign Analysis",
      description: "Traffic sign classification system that identifies and translates signs in real-time using deep learning and computer vision.",
      technologies: ["CNN", "OpenCV", "TensorFlow", "Python", "Machine Learning"],
      liveLink: "https://traffic-sign-analysis.com",
      githubLink: "https://github.com/Sairaj0408/traffic-sign-analysis",
      image: TrafficSignImg,
      features: [
        "Convolutional Neural Network (CNN) for accurate sign recognition",
        "Real-time image processing and classification",
        "User-friendly graphical interface for image uploads"
      ]
    }
  ],

  // Experience Section (Student - focus on projects and learning)
  experience: [
    {
      id: 1,
      company: "Personal Projects",
      role: "Full Stack Developer",
      period: "2022 - Present",
      responsibilities: [
        "Developed full-stack web applications using MERN stack",
        "Implemented real-time features using Socket.io",
        "Built machine learning models for computer vision applications",
        "Created responsive user interfaces with modern design principles"
      ]
    },
    {
      id: 2,
      company: "Academic Projects",
      role: "Student Developer",
      period: "2021 - Present",
      responsibilities: [
        "Collaborated on team projects using version control (Git)",
        "Applied OOP concepts in Java and C++ programming",
        "Developed database-driven applications",
        "Participated in coding competitions and hackathons"
      ]
    }
  ],

  // Education Section
  education: [
    {
      id: 1,
      degree: "BTech in Computer Science",
      institution: "Vishwakarma Institute of Information Technology, Pune",
      year: "Nov 2022 – Present",
      grade: "6.95/10.0 GPA"
    },
    {
      id: 2,
      degree: "HSC (PCMB) Board",
      institution: "G.M.D. Arts, B.W. Commerce & Science College",
      year: "May 2022",
      grade: "49.17%"
    },
    {
      id: 3,
      degree: "SSC Board",
      institution: "L.S.B. Waje Vidyalaya",
      year: "March 2020",
      grade: "89.60%"
    }
  ],

  // Certifications Section
  certifications: [
    {
      id: 1,
      name: "Microsoft Power BI Data Analyst",
      issuer: "Microsoft",
      year: "2024"
    },
    {
      id: 2,
      name: "Programming using JAVA",
      issuer: "Infosys",
      year: "2023"
    },
    {
      id: 3,
      name: "Python Fundamentals",
      issuer: "Infosys",
      year: "2023"
    },
    {
      id: 4,
      name: "Cisco Certified Network Associate (CCNA)",
      issuer: "Cisco",
      year: "2023"
    }
  ]
};
