import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  heidisql,
  git,
  figma,
  fontys,
  huygensLyceum,
  wetzels,
  wrapxperience,
  gelukshuys,
  threejs,
} from "@/public/assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "UX UI Designer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "HeidiSQL",
    icon: heidisql,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "HAVO NT & NG",
    company_name: "Huygens Lyceum",
    icon: huygensLyceum,
    iconBg: "#383E56",
    date: "2017 - 2023",
    points: [
      "I did a combination of classes so I had both the NT and NG profile. I had a lot of fun doing this and I learned a lot about different subjects.",
    ],
  },
  {
    title: "Media design",
    company_name: "Fontys Hogeschool",
    icon: fontys,
    iconBg: "#673366",
    date: "2023 - 2025",
    points: [
      "Learning about UX and UI design and how to create user-friendly interfaces.",
      "Learned about the iterative design process and how to create prototypes and test them with users.",
      "Practicing my design skills by creating brand guides and designing websites and applications.",
      "Working on my 3D modeling skills in Blender and creating 3D assets for use in my designs.",
    ],
  },
  {
    title: "Front end Developer",
    company_name: "Fontys Hogeschool",
    icon: fontys,
    iconBg: "#673366",
    date: "2025 - 2026",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Immersive Experience Design",
    company_name: "Fontys Hogeschool",
    icon: fontys,
    iconBg: "#673366",
    date: "2026 - 2027",
    points: [
      "Learning about immersive experience design and how to create engaging and interactive experiences using technologies such as virtual reality and augmented reality.",
      "Practicing my design skills by creating prototypes and testing them with users.",
      "Working on my 3D modeling skills in Blender and creating 3D assets for use in my designs.",
    ],
  }
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Wetzels",
    description:
      "Web based app to keep track of jobs and projects in a construction company. The app is biult with React and vite and uses a HeidiSQL database.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "heidisql",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: wetzels,
    source_code_link: "https://github.com/PNG-studios/Wetzels_Frontend",
  },
  {
    name: "Wrap-xperience",
    description:
      "Website for a client that wraps kitchens",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindCSS",
        color: "pink-text-gradient",
      },
    ],
    image: wrapxperience,
    source_code_link: "https://wrap-xperience.nl",
  },
  {
    name: "'t Gelukshuys'",
    description:
      "A project for a client who helps people with their mental health.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "module css",
        color: "pink-text-gradient",
      },
    ],
    image: gelukshuys,
    source_code_link: "https://github.com/PNG-studios/Wetzels_Frontend",
  },
];

export { services, technologies, experiences, testimonials, projects };
