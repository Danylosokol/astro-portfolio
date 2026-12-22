import type { Hero, Metadata, Navbar, Skills, Socials } from "@types";

import logoImg from "@assets/img/components/logo.webp";
import profileImg from '@assets/img/pages/homepage/hero/portrait.webp'

export const HOME: Metadata = {
  title: "Danylo Sokol - Software Engineer",
  description:
    "Software Engineer with over 2 years' experience. First class honours degree in Computer Science. Specialised in React.js, TypeScript, Node.js and SQL for full stack web development. Dedicated to responsive design, web accessibility and optimisation.",
};

export const NAVBAR: Navbar = {
  logo: { src: logoImg.src, alt: "website logo" },
  links: [
    {
      name: "Experience",
      href: "#experience",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ],
};

export const SOCIALS: Socials = {
  email: {
    name: "danylo.sokol2504@gmail.com",
    href: "mailto:danylo.sokol2504@gmail.com",
    icon: "mdi:email",
  },
  github: {
    name: "GitHub",
    href: "https://github.com/Danylosokol",
    icon: "mdi:github",
  },
  facebook: {
    name: "Facebook",
    href: "https://facebook.com/danylo.sokol.5/",
    icon: "mdi:facebook",
  },
  linkedin: {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/danylo-sokol/",
    icon: "mdi:linkedin",
  },
  leetcode: {
    name: "LeetCode",
    href: "https://leetcode.com/u/DanyloSokol/",
    icon: "cib:leetcode",
  },
};

export const HERO: Hero = {
  title: "Software Engineer",
  description:
    "Software Engineer at Tipalti with a first-class CS degree and AWS certification, specialising in backend-focused full-stack engineering and event-driven systems. I build reliable and scalable fintech and AI products with TypeScript, Node.js and React. Currently developing Go expertise.",
  location: "London UK",
  socials: SOCIALS,
  cv: {
    href: "https://docs.google.com/document/d/1TvnAKG_umT3_Bpp9vgTCI7Iqqk5DWBjZLBG-qzIRs0M/edit?usp=sharing",
    name: "Open Resume",
  },
  image: {
    src: profileImg.src,
    alt: "Profile picture",
  },
};

export const SKILLS: Skills = [
  "TypeScript",
  "Node.js",
  "React",
  "AWS",
  "Go",
  "JavaScript",
  "Next.js",
  "React Native",
  "Express.js",
  "PHP",
  "Event-driven systems",
  "Microservices",
  "REST APIs",
  "GraphQL",
  "Kafka",
  "RabbitMQ",
  "AI agents",
  "LLM applications",
  "AWS Bedrock",
  "AWS Bedrock AgentCore",
  "Mastra",
  "PostgreSQL",
  "MSSQL",
  "MongoDB",
  "MySQL",
  "DynamoDB",
  "SQL",
  "Prisma ORM",
  "TanStack DB",
  "Electric SQL",
  "Kubernetes",
  "Docker",
  "Terraform",
  "CI/CD",
  "Observability",
  "Datadog",
  "Nx",
  "CircleCI",
  "GitHub Actions",
  "S3",
  "Step Functions",
  "SQS",
  "EventBridge",
  "CloudWatch",
  "AWS Elastic Beanstalk",
  "Serverless",
  "Cloudflare",
  "GCP",
  "GCP App Engine",
  "Vercel",
  "Jest",
  "Automated testing",
  "WCAG AA accessibility",
  "axe DevTools",
  "Evinced",
  "React Router",
  "SCSS",
  "Tailwind CSS",
  "Material UI",
  "Theme UI",
  "Prismic",
  "Headless CMS",
  "WordPress",
  "Figma",
  "Stripe",
  "Git",
  "GitHub",
];
