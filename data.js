// ===== EDIT YOUR PORTFOLIO CONTENT HERE =====
// Sources: Mostafa_Ismail_CV.pdf and the certificate images in certs.
// Anything not found in those sources is marked with a TODO comment.
window.DATA = {
  name: "Mostafa Ismail Mohammed Ali",
  shortName: "Mostafa Ismail",
  title: "Junior Software Engineer · .NET Backend · AI & Computer Vision",
  headline: "I build backend systems and AI applications that solve real problems.",
  intro: "Intelligent Systems Engineering student at Helwan National University (graduating January 2027). ITI-trained in .NET backend development and NTI-trained in AI, computer vision and IoT.",
  email: "mostafaiismail9@gmail.com",
  location: "Maadi, Cairo, Egypt",
  linkedin: "https://www.linkedin.com/in/mostafa-ismail9/",
  github: "", // TODO: add your GitHub profile URL, e.g. "https://github.com/yourname". The GitHub button appears automatically.
  cv: "Mostafa_Ismail_CV.pdf",
  photo: "profile.jpg",
  // Contact form: paste your Formspree form URL (https://formspree.io/f/xxxxxxx). Leave empty to use the email app fallback.
  formEndpoint: "",
  openTo: ["Junior Software Engineer", ".NET Backend Developer", "AI / Machine Learning Developer", "Full-Stack Developer"],
  about: [
    "I'm an Intelligent Systems Engineering student at the Faculty of Engineering, Helwan National University, graduating in January 2027. My coursework covered data structures, algorithms, artificial intelligence, machine learning, embedded systems, databases and digital communication.",
    "On the backend side, I completed the 120-hour Web Development using .NET course at the Information Technology Institute (ITI): SQL Server, C#, Entity Framework and ASP.NET MVC. On the AI side, I completed the NTI/Huawei AI track, Huawei's HCIA-AI course, NTI's Deep Learning for Computer Vision program, an AI training program at Zewail City, and NTI/ITIDA's IoT Applications course.",
    "My graduation project, Smart Alert Watch, brings these together: an AI-powered wearable that detects important environmental sounds and alerts deaf and hard-of-hearing users through vibration and a display. Since 2023 I have also been a problem-solving member at Pixels Egypt, practicing competitive programming in C++.",
    "I'm looking for junior roles in .NET backend development, software engineering, AI / machine learning, or full-stack development."
  ],
  skills: [
    { group: "Programming Languages", items: ["C", "C++", "C#", "Python", "Java", "JavaScript"] },
    { group: "Backend Development", items: ["ASP.NET MVC", "Entity Framework", "FastAPI", "Flask"] },
    { group: "Frontend & Mobile", items: ["HTML", "CSS", "JavaScript", "Flutter"] },
    { group: "Databases", items: ["SQL Server", "MySQL", "SQLite"] },
    { group: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "Computer Vision", "CNNs", "OpenCV", "MediaPipe", "TensorFlow Lite"] },
    { group: "Embedded Systems & IoT", items: ["Arduino", "ESP32-S3", "TM4C123G", "Bare-metal C", "Bluetooth Low Energy", "IoT"] },
    // Git / GitHub kept from the earlier version of the site; they are not listed in the CV.
    { group: "Tools", items: ["MATLAB", "Proteus", "Git", "GitHub"] }
  ],
  experience: [
    { role: "Problem Solving Member", org: "Pixels Egypt Organization", place: "Cairo, Egypt", date: "2023 – Present",
      points: ["Practiced competitive programming and solved algorithmic problems in C++.",
               "Strengthened data structures, algorithms and logical problem solving.",
               "Took part in technical sessions and programming contests, and received a certificate of achievement for my efforts as a member of the Problem Solving Instructors."] }
  ],
  // image: path to a screenshot (e.g. "projects/smart-alert-watch.jpg"); github / demo: links. Empty values are hidden.
  projects: [
    { featured: true, title: "Smart Alert Watch", tag: "Graduation project",
      desc: "An AI-powered wearable that helps deaf and hard-of-hearing users notice important sounds around them.",
      features: ["Detects important environmental sounds using AI", "Alerts the wearer through vibration and a display"],
      tech: ["Python", "FastAPI", "Flutter", "TensorFlow Lite", "ESP32-S3", "Bluetooth Low Energy"],
      image: "", github: "", demo: "" },
    { title: "Digital Facial Recognition Attendance System", tag: "AI · Web",
      desc: "An attendance management system that recognizes faces in real time and records attendance automatically.",
      features: ["Real-time web dashboard", "Automated attendance tracking and analytics", "CSV export and student management"],
      tech: ["Python", "Flask", "OpenCV", "MediaPipe", "SQLite", "HTML", "CSS", "JavaScript"], image: "", github: "", demo: "" },
    { title: "Vehicle Fault Detection and Logging System", tag: "Embedded",
      desc: "An automotive monitoring system on a TM4C123G microcontroller, written in bare-metal C.",
      features: ["Fault logging to EEPROM", "PWM fan control and intelligent window control", "Ultrasonic collision detection", "UART, I2C LCD and ADC sensor integration"],
      tech: ["C", "TM4C123G", "UART", "I2C", "PWM", "ADC"], image: "", github: "", demo: "" },
    { title: "Face Mask Detection using CNN", tag: "Deep learning",
      desc: "A convolutional neural network that detects whether a person is wearing a face mask.",
      features: ["Image preprocessing and model training", "Real-time detection from a camera feed"],
      tech: ["Python", "CNN", "OpenCV"], image: "", github: "", demo: "" },
    { title: "House Price Prediction System", tag: "Machine learning",
      desc: "A machine learning model that predicts house prices from property data.",
      features: ["Data preprocessing and visualization", "Model training and evaluation"],
      tech: ["Python", "Machine Learning"], image: "", github: "", demo: "" },
    { title: "Hospital Website", tag: "Web",
      desc: "A responsive hospital management website.",
      features: ["Responsive, user-friendly interface", "Database integration"],
      tech: ["HTML", "CSS", "JavaScript"], image: "", github: "", demo: "" },
    { title: "Arduino-Based Smart Car", tag: "Embedded",
      desc: "A smart vehicle built with Arduino, sensors and motor drivers.",
      features: ["Obstacle detection", "Autonomous movement"],
      tech: ["Arduino", "Embedded C", "Sensors", "Motor drivers"], image: "", github: "", demo: "" },
    // Not in the CV; kept from the earlier version of the site.
    { title: "Prayer Times Clock", tag: "Embedded",
      desc: "An embedded system built on the ATmega32 that displays prayer times.",
      features: [], tech: ["ATmega32", "LCD", "MAX7219"], image: "", github: "", demo: "" }
  ],
  education: { school: "Helwan National University", faculty: "Faculty of Engineering", major: "B.Sc. in Intelligent Systems Engineering", years: "2023 – 2027", graduation: "Expected graduation: January 2027",
    project: "Graduation project: Smart Alert Watch, an AI-powered wearable for deaf and hard-of-hearing users",
    coursework: ["Data Structures", "Algorithms", "Artificial Intelligence", "Machine Learning", "Embedded Systems", "Databases", "Digital Communication"] },
  training: [
    { title: "Web Development using .NET", org: "Information Technology Institute (ITI)", date: "3 – 28 Aug 2025", detail: "120 hours: SQL Server, C#, Entity Framework, ASP.NET MVC", img: "iti-net.jpg" },
    { title: "Artificial Intelligence (AI) Track", org: "NTI / Huawei Egyptian Talent Academy", date: "26 Jul – 6 Aug 2025", detail: "80 hours · Score 91.5%", img: "nti-ai.jpg" },
    { title: "HCIA-AI V4.0 Course", org: "Huawei ICT Academy", date: "Issued 6 Aug 2025", detail: "Certificate of completion", img: "huawei-hcia.jpg" },
    { title: "Deep Learning for Computer Vision", org: "NTI · Digital Egypt Youth", date: "23 Oct 2025 – 29 Jan 2026", detail: "72 hours · Score 93%", img: "cv-deep-learning.jpg" },
    { title: "Internet of Things (IoT) Applications", org: "ITIDA / NTI", date: "10 Aug – 4 Sep 2025", detail: "120 hours · Score 91%", img: "iot.jpg" },
    { title: "Problem Solving Instructor", org: "Pixels", date: "Certificate of achievement", detail: "Recognized for his efforts as a member of Problem Solving Instructors", img: "problem-solving.jpg" },
    { title: "AI Training Program", org: "Zewail City of Science and Technology", date: "2025", detail: "Hands-on AI projects and practical applications", img: "" },
    // Not in the CV; kept from the earlier version of the site.
    { title: "Full Stack Web Development", org: "Elzero Web School", date: "", detail: "Front-end and back-end", img: "" }
  ]
};
