// ============================================================
// Portfolio Data — Edit this file to update your portfolio
// ============================================================

export const personalInfo = {
  name: 'Raj Bhanderi',
  role: 'Full Stack Developer',
  tagline: 'Crafting digital experiences that leave a lasting impression.',
  email: 'rajbhanderi8080@gmail.com',
  phone: '+919173628080',
  location: 'Ahemadabad',
  cvUrl: '/raj_bhanderi_cv.pdf',
  github: 'https://github.com/RajBhanderi80',
  linkedin: 'https://www.linkedin.com/in/raj-bhanderi-269863243/',
  bio: [
    "I'm a passionate Full Stack Developer with 2 years of experience building scalable web applications. I specialize in crafting clean, efficient code and transforming complex problems into elegant digital solutions.",
    "My expertise spans the entire development lifecycle — from architecting robust backends to designing pixel-perfect, performant front-end experiences. I'm deeply enthusiastic about modern JavaScript ecosystems, cloud infrastructure, and developer tooling.",
    "When I'm not coding, you'll find me contributing to open-source projects, mentoring junior developers, or exploring the intersection of design and technology.",
  ],
};

export const stats = [
  { value: 2, label: 'Years Experience' },
  { value: 30, label: 'Mobile Application', suffix: '+' },
  { value: 10, label: 'Web Application', suffix: '+' },
  { value: 5, label: 'IOT Projects', suffix: '+' },
];

export const skills = {
  Frontend: [
    { name: 'Flutter', level: 92 },
    { name: 'Dart', level: 90 },
    { name: 'React', level: 88 },
    { name: 'CSS / Tailwind', level: 82 },
    { name: 'Responsive UI', level: 85 },
  ],
  Backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Express.js', level: 88 },
    { name: 'REST APIs', level: 92 },
    { name: 'Python', level: 80 },
  ],
  Database: [
    { name: 'MongoDB', level: 84 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'Firebase', level: 78 },
  ],
  Tools: [
    { name: 'Git', level: 88 },
    { name: 'Postman', level: 86 },
    { name: 'Figma', level: 70 },
    { name: 'Web Socket', level: 75 },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Modern E-Commerce',
    description:
      'A full-featured web store with real-time inventory management, secure Stripe payments, and a personalized user dashboard.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Web Application',
    featured: true,
    details:
      'This project implements a robust e-commerce solution with a microservices backend. It features dynamic product filtering, a secure checkout process, and an administrative panel for order tracking.',
  },
  {
    id: 2,
    title: 'AI Task Manager',
    description:
      'A collaborative productivity tool with AI-driven task prioritization, real-time sync, and intuitive Kanban boards.',
    tech: ['React', 'MongoDB', 'Socket.io', 'Express'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Web Application',
    featured: true,
    details:
      'Real-time collaboration is the core of this task manager. Users can create shared boards, assign tasks, and receive AI suggestions for workflow optimization.',
  },
  {
    id: 3,
    title: 'Crypto Dashboard',
    description:
      'A high-performance financial dashboard for tracking cryptocurrency markets with live data feeds and interactive charts.',
    tech: ['React', 'D3.js', 'WebSockets', 'Tailwind'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Web Application',
    featured: false,
    details:
      'Leveraging WebSockets for real-time price updates and D3.js for complex data visualization, this dashboard provides deep insights into market trends.',
  },
  {
    id: 4,
    title: 'TeleHealth Platform',
    description:
      'A secure telemedicine web application featuring encrypted video consultations and patient record management.',
    tech: ['React', 'WebRTC', 'Node.js', 'Firebase'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Web Application',
    featured: true,
    details:
      'Built with WebRTC for peer-to-peer video communication, this platform ensures HIPAA-compliant data handling and seamless doctor-patient interactions.',
  },
  {
    id: 5,
    title: 'Habit Tracker App',
    description:
      'A comprehensive mobile app for tracking habits and progress with beautiful charts.All data store in local storage there is no backend.',
    tech: ['Flutter', 'Dart'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Mobile Application',
    featured: true,
    details:
      'A natively compiled mobile app built with Flutter. It features a rich UI, local storage for offline use, and cloud sync for data persistence across devices.',
  },
  {
    id: 6,
    title: 'Real-Time Chat App',
    description:
      'A cross-platform mobile messaging app with end-to-end encryption, push notifications, and media sharing.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'Mobile Application',
    featured: false,
    details:
      'This mobile application focuses on security and speed. It uses custom Socket.io implementation for instant messaging and Firebase Cloud Messaging for notifications.',
  },
  {
    id: 7,
    title: 'Light Control Panel',
    description:
      'A cross-platform mobile app for controlling lights with wireless connection and end-to-end encryption.',
    tech: ['Flutter', 'Dart', 'Embedded'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'IOT Projects',
    featured: false,
    details:
      'This project is a cross-platform mobile application designed to control smart lighting systems wirelessly. It allows users to turn lights on/off, adjust brightness, and manage multiple devices in real time. The app emphasizes security by implementing end-to-end encryption (E2EE) to ensure that all communication between the mobile device and lighting hardware remains private and protected.',
  },
  {
    id: 8,
    title: 'Bluetooth RC Car Controller',
    description:
      'A custom mobile application for wireless control of a remote-controlled toy car.',
    tech: ['Flutter', 'Bluetooth Serial', 'Arduino'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'IOT Projects',
    featured: true,
    details:
      'This project involved building a custom Bluetooth controller using Flutter to manage the steering and speed of an Arduino-based RC car. It features a responsive joystick UI and low-latency communication over Bluetooth Serial for precise maneuverability.',
  },
  {
    id: 9,
    title: 'Wi-Fi Surveillance Drone',
    description:
      'A camera-equipped quadcopter featuring live video streaming and remote Wi-Fi control.',
    tech: ['Flutter', 'ESP32-CAM', 'WebSockets', 'PID Tuning'],
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    category: 'IOT Projects',
    featured: false,
    details:
      'The Wi-Fi Surveillance Drone provides a first-person view (FPV) through a live camera stream on the mobile app. Built with ESP32-CAM and specialized PID tuning for stability, it allows users to pilot the drone remotely while monitoring high-quality telemetry and video in real-time.',
  },
];

export const experience = [
  {
    id: 1,
    type: 'work',
    title: 'Senior Full Stack Developer',
    organization: 'Initio TechMedia',
    location: 'Ahemadabad',
    duration: 'Jan 2024 – Present',
    description:
      'Leading end-to-end development of scalable mobile and web applications using Flutter and Dart. Designed and implemented robust backend services with Firebase and PostgreSQL, ensuring secure data handling and high performance. Optimized application performance, integrated real-time features, and managed deployment workflows. Collaborated with cross-functional teams and mentored developers to deliver high-quality, user-centric solutions.',
    skills: ['Flutter', 'Dart', 'Firebase', 'PostgreSQL'],
  },
  // {
  //   id: 2,
  //   type: 'work',
  //   title: 'Full Stack Developer',
  //   organization: 'Vercel',
  //   location: 'Remote',
  //   duration: 'Mar 2021 – Dec 2022',
  //   description:
  //     'Built and maintained core features for the Vercel deployment platform. Developed the analytics dashboard used by 200K+ developers daily. Contributed to Next.js open-source.',
  //   skills: ['Next.js', 'Node.js', 'AWS', 'Redis'],
  // },
  // {
  //   id: 3,
  //   type: 'work',
  //   title: 'Frontend Developer',
  //   organization: 'Airbnb',
  //   location: 'San Francisco, CA',
  //   duration: 'Jun 2019 – Feb 2021',
  //   description:
  //     'Redesigned the host management dashboard, improving task completion rate by 35%. Implemented a new design system adopted across 12 product teams. Improved Core Web Vitals scores.',
  //   skills: ['React', 'TypeScript', 'GraphQL', 'Figma'],
  // },
  {
    id: 2,
    type: 'education',
    title: 'BE Computer Science',
    organization: 'Government Engineering Collage',
    location: 'Rajkot',
    duration: '2021 – 2025',
    description:
      'Completed Bachelor of Engineering in Computer Science with a strong foundation in software development, data structures, and system design. Gained hands-on experience through academic projects in web development, database management, and real-world problem solving. Focused on building scalable applications and understanding modern development practices.',
    skills: ['Data Structures', 'Algorithms', 'Web Development', 'Database Management', 'Software Engineering'],
  },
];

export const services = [
  {
    icon: '📱',
    title: 'Mobile App Development',
    description:
      'Developing high-performance, cross-platform mobile applications with Flutter and Dart, featuring smooth animations and native-level UX.',
  },
  {
    icon: '🌐',
    title: 'Full-Stack Web Development',
    description:
      'Building responsive, SEO-optimized web applications using React and Tailwind CSS, focused on performance and modern design.',
  },
  {
    icon: '🔌',
    title: 'Backend & API Engineering',
    description:
      'Architecting scalable Node.js and Express servers with secure REST APIs and real-time communication using WebSockets.',
  },
  {
    icon: '🗄️',
    title: 'Database Architecture',
    description:
      'Engineering efficient data schemas and high-performance queries with MongoDB, PostgreSQL, and Firebase integration.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design Implementation',
    description:
      'Translating complex Figma designs into pixel-perfect, interactive interfaces with a focus on usability and accessibility.',
  },
  {
    icon: '🚀',
    title: 'System Optimization',
    description:
      'Enhancing application speed and reliability through custom optimization strategies, clean code practices, and robust CI/CD.',
  },
];
