// ✏️  Edit this file to make the portfolio yours. Every section reads from here.

export const profile = {
  name: "Kunal A. Chore",
  initials: "K.C",
  role: "UI Developer",
  tagline: "I turn designs into fast, accessible, pixel-accurate interfaces.",
  intro:
    "I transform ideas into elegant, responsive web experiences through thoughtful design and modern frontend development.",
  photo: "/profile.jpg", // put your photo in /public/profile.jpg
  email: "kunalchore8@gmail.com",
  linkedin: "https://www.linkedin.com/in/your-handle",
  github: "https://github.com/kunalchore",
  location: "Nagpur, India",
  resume: "./resume.pdf", // e.g. '/resume.pdf' (place the file in /public)
  experience: "8+ years", // change to your real experience
};

export const about = {
  paragraphs: [
    "I am a UI Developer who cares about the gap between a design file and a working page. I translate Figma and Adobe XD mockups into clean, componentised React code that looks right on every screen and works for every user.",
    "Day to day I work with HTML5, CSS3, JavaScript and React, styled with Tailwind, Bootstrap or SCSS depending on the project, and shipped through Git and Azure DevOps.",
  ],
  highlights: [
    ["Responsive by default", "Mobile-first layouts tested from 320px up."],
    [
      "Accessible by habit",
      "Semantic HTML, keyboard support, readable contrast.",
    ],
    [
      "Design-minded",
      "Comfortable with wireframes, mockups and design handoff.",
    ],
  ],
  goal: "Goal: Passionate about building impactful digital products while growing my expertise in frontend developer, reusable components, and scalable design systems.",
};

export const skillGroups = [
  { title: "Front-end", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  {
    title: "CSS and responsive UI",
    items: [
      "Bootstrap",
      "Tailwind CSS",
      "SCSS",
      "BEM",
      "Material-UI",
      "Responsive Web Design",
    ],
  },
  {
    title: "UI/UX and design",
    items: [
      "Figma",
      "Adobe XD",
      "Adobe Photoshop",
      "Wireframes",
      "UI Mockups",
      "Stitch",
    ],
  },
  {
    title: "Development tools",
    items: [
      "Microsoft Visual Studio",
      "Visual Studio Code",
      "Notepad++",
      "Sublime Text",
    ],
  },
  { title: "Version control", items: ["Azure DevOps (TFS)", "Git"] },
  { title: "Database", items: ["SQL (Knowledge)"] },
  { title: "Data Visualization", items: ["D3.js, Recharts (Knowledge)"] },
  {
    title: "Automation Testing",
    items: ["Playwright with JavaScript (Good to Have)"],
  },
];

export const projects = [
  {
    title: "TDG HRMS",
    description:
      "Digital HRMS is a Cloud-based HR Management platform that will automate your HR processes.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Bootstrap",
      "SCSS",
      "Stich",
      "Material-UI",
      "Photoshop",
    ],
    live: "https://www.digitalhrms.com/",
    image: "./images/HRMS.PNG", // e.g. '/projects/aurora.png' (place in /public/projects)
    colors: ["#3355FF", "#7C9BFF"],
  },
  {
    title: "Personal portfolio",
    description:
      "A portfolio focused on frontend engineering, UI craft, selected work and professional experience.",
    tech: ["HTML5", "Tailwind", "JavaScript", "React", "Photoshop"],
    live: "https://example.com",
    repo: "https://github.com/your-username/bloom-store",
    image: "./images/portfolio.PNG",
    colors: ["#FF6A4D", "#FFB199"],
  },
  {
    title: "Weather App is developed as a study purpose",
    description:
      "The application displays weather details such as temperature, humidity, wind speed, and weather conditions for different locations.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "OpenWeather API",
      "Unsplash API",
      "MapTiler API",
    ],
    // live: "https://example.com",
    repo: "https://github.com/your-username/weather-app",
    image: "./images/weather.PNG",
    colors: ["#12152B", "#4A55A8"],
  },
];

export const experience = [
  {
    role: "UI Engineer",
    company: "Digital Group Infotech Pvt Ltd Pune, MH, IN",
    period: "April 2020 to Present",
    points: [
      "Translate design concepts and product requirements into functional, responsive front-end interfaces.",
      "Work with product managers, engineers, and other stakeholders to design and implement user-centred solutions.",
      "Built responsive React interfaces from Figma, Adobe XD and PSD designs for enterprise web apps.",
      "Managed source code and builds with Git and Azure DevOps (TFS).",
    ],
  },
  {
    role: "UI Developer",
    company: "Visa-Ecom Multiservices Ltd Pune, MH, IN",
    period: "April 2019 to April 2020",
    points: [
      "Converted PSD and XD mockups into cross-browser HTML, CSS and JavaScript.",
      "Standardised styles with SCSS and BEM, making pages faster to update.",
    ],
  },
  {
    role: "UI Designer",
    company: "Nucleousys Tech Pune, MH, IN",
    period: "Dec 2018 to April 2019",
    points: [
      "Designed user interfaces for websites, mobile applications, and dashboards.",
    ],
  },
  {
    role: "UI / Web & Graphics Designer",
    company: "Panacea Info-tech Pvt. Ltd Pune, MH, IN",
    period: "Sept 2017 to Nov 2018",
    points: [
      "Designed website layouts, web pages, landing pages and social media posts using Adobe Photoshop CC. ",
    ],
  },
];

export const education = {
  degrees: [
    {
      title: "MCA",
      place: "Amaravati University [SGBAU]",
      period: "2015",
    },
    {
      title: "BCA",
      place: "Your College",
      period: "2012",
    },
  ],
  certifications: [
    "UI-Web Design Certification [Edit institute pune]",
    "React.js Certification [udemy]",
  ],
};
