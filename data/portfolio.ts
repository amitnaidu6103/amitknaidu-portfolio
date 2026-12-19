import type { EliasProps } from '@/components/ui/elias-author-hero'
import type { TechIconKey } from '@/components/portfolio/tech-icons'

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  track: string
  tags: string[]
  highlights: string[]
}

export interface ProjectArchitectureLayer {
  layer: string
  component: string
  detail: string
}

export interface ProjectImageSlide {
  src: string
  alt: string
  label: string
  caption: string
}

export interface ProjectWorkflowStep {
  step: string
  title: string
  detail: string
}

export interface ProjectItem {
  id: string
  shortLabel: string
  title: string
  category: 'Cloud & DevOps' | 'Full Stack' | 'IoT & Data'
  roleContext: string
  stack: string[]
  techStack: { name: string; icon: TechIconKey }[]
  summary: string
  overview?: string
  problem: string
  objectives?: string[]
  solution: string[]
  architecture: ProjectArchitectureLayer[]
  workflow?: ProjectWorkflowStep[]
  features?: string[]
  images: ProjectImageSlide[]
  architectureSvg?: string
  workflowImage?: ProjectImageSlide
  highlights: string[]
  githubUrl?: string
  liveUrl?: string
  isPlaceholderVisuals?: boolean
}

export interface SkillItem {
  name: string
  icon: TechIconKey
}

export interface SkillGroup {
  title: string
  items: SkillItem[]
}

export interface CertificationItem {
  name: string
  issuer: string
  vendorKey: 'AWS' | 'Oracle' | 'EduBridge'
  badge: string
  level: string
  focus: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  year: string
  score: string
  scorePct: number
  stage: string
}

export const CONTACT_INFO = {
  fullName: 'Amitkumar Naidu',
  location: 'Mumbai, India',
  email: 'amitkumarnaidu2@gmail.com',
  phones: ['+91 7738076948', '+91 9820346955'],
  linkedin: 'https://linkedin.com/in/amitkumarnaidu06',
  linkedinLabel: 'linkedin.com/in/amitkumarnaidu06',
  github: 'https://github.com/amitnaidu6103',
  languages: ['English', 'Hindi', 'Marathi', 'Odia', 'Telugu'],
}

export const PORTFOLIO_HERO_PROPS: EliasProps = {
  brand: { name: 'Naidu', href: '#top' },
  navLinks: {
    left: [
      { label: 'Profile', href: '#profile', active: true },
      { label: 'Experience', href: '#experience' },
    ],
    right: [
      { label: 'Projects', href: '#projects' },
      { label: 'Credentials', href: '#credentials' },
    ],
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Mumbai, IN', detail: 'Cloud & Full Stack' },
  name: { first: 'Amitkumar', last: 'Naidu' },
  intro: {
    roles: ['DevOps', 'Cloud', 'Full Stack'],
    headline: ['Resilient systems,', 'built end to end.'],
    description:
      'AWS Solutions Architect & MCA candidate crafting automated CI/CD pipelines, Terraform infrastructure, and Java / Next.js applications.',
  },
  portrait: {
    src: '/portrait.webp',
    alt: 'Amitkumar Naidu portrait',
    width: 819,
    height: 1024,
  },
  letter: {
    eyebrow: 'Engineering Note',
    greeting: 'Dear team,',
    stamp: 'AWS\nSAA',
    postmark: 'Mumbai',
    seal: 'AN',
    sealing: 'Shipping to',
    counter: 'Note',
    messages: [
      'Automate infrastructure with Terraform so every environment stays reproducible and auditable.',
      'Pair clean Spring Boot and Next.js interfaces with Dockerized CI/CD pipelines from day one.',
      'Design AWS architectures around least-privilege IAM, observability, and graceful auto scaling.',
      'Bridge industrial IoT telemetry, backend APIs, and cloud operations with clear documentation.',
    ],
  },
  socialLinks: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/amitkumarnaidu06' },
    { label: 'Email', href: 'mailto:amitkumarnaidu2@gmail.com' },
    { label: 'Call', href: 'tel:+917738076948' },
  ],
  splash: {
    drawAt: 0.05,
    drawDuration: 0.55,
    floodAt: 0.45,
    floodDuration: 0.5,
    openAt: 1.05,
    openDuration: 0.65,
    fontTimeout: 0.25,
  },
  motion: {
    delays: {
      nav: 0,
      first: 0.04,
      last: 0.1,
      portrait: 0.16,
      book: 0.2,
      pad: 0.24,
      intro: 0.28,
      socials: 0.36,
    },
    spotlight: {
      radius: 145,
      readyAfter: 0.65,
    },
  },
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'DevOps Engineer Intern',
    company: 'Wemurz Services LLP',
    location: 'Thane (Remote)',
    period: 'Dec 2025 – Oct 2026',
    track: 'CI/CD & Infrastructure as Code',
    tags: ['Jenkins', 'GitHub Actions', 'Terraform', 'Docker', 'AWS EC2 / S3 / IAM / VPC', 'CloudWatch'],
    highlights: [
      'Built and maintained CI/CD pipelines with Jenkins and GitHub Actions to automate build, test, and deployment workflows.',
      'Provisioned and automated cloud infrastructure with Terraform, applying Infrastructure as Code (IaC) practices.',
      'Containerized applications with Docker for consistent, repeatable deployments across environments.',
      'Worked with AWS EC2, S3, IAM, VPC, and CloudWatch to support application hosting, monitoring, and access control.',
      'Troubleshot deployment issues with senior engineers and improved DevOps workflows in Agile, Git-based teams.',
    ],
  },
  {
    role: 'Cloud Computing Intern',
    company: 'MagicBus India Foundation',
    location: 'Thane',
    period: 'Jul 2024 – Dec 2024',
    track: 'AWS Cloud & Automation',
    tags: ['Docker', 'Jenkins', 'AWS CodePipeline', 'Lambda & RDS', 'ALB & Security Groups', 'CloudWatch'],
    highlights: [
      'Containerized REST API-driven applications with Docker and automated deployments using Jenkins and AWS CodePipeline.',
      'Provisioned and managed AWS EC2, S3, Lambda, RDS, IAM, and VPC for scalable, cloud-native applications.',
      'Configured CloudWatch monitoring, security groups, and Application Load Balancers for high availability.',
      'Improved deployment efficiency and infrastructure scalability through end-to-end automation.',
    ],
  },
  {
    role: 'Software Application Developer Intern',
    company: 'Eagle Control Systems',
    location: 'Kalyan',
    period: 'Oct 2023 – Apr 2024',
    track: 'Java Backend & Industrial IoT',
    tags: ['Java (OOP)', '.NET Server-Client', 'Live IoT Telemetry', 'Automation Scripts', 'Agile'],
    highlights: [
      'Developed and maintained Java backend modules for industrial control systems using object-oriented design and exception handling.',
      'Integrated .NET-based real-time server-client communication for live telemetry and device data exchange across IoT projects.',
      'Automated debugging tasks with scripts and contributed to Agile sprint planning and code reviews.',
    ],
  },
  {
    role: 'Product Testing Intern',
    company: 'Perpetual Gravity Labs',
    location: 'Navi Mumbai',
    period: 'Jul 2022 – Feb 2023',
    track: 'IoT Prototyping & QA',
    tags: ['IoT Prototypes', 'Sensors & Microcontrollers', 'Hardware Testing', 'Technical Documentation'],
    highlights: [
      'Designed and tested IoT prototypes using sensors and microcontrollers; performed functional testing of embedded hardware.',
      'Prepared technical documentation and test reports to identify issues and improve product quality.',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aws-multi-tier',
    shortLabel: 'AWS Multi-Tier',
    title: 'AWS Cloud Infrastructure & Scalable Web Application',
    category: 'Cloud & DevOps',
    roleContext: 'Cloud & Infrastructure Architecture',
    stack: ['EC2', 'VPC', 'ALB', 'Auto Scaling', 'Route 53', 'CloudWatch', 'S3'],
    techStack: [
      { name: 'AWS EC2', icon: 'ec2' },
      { name: 'VPC & Subnets', icon: 'vpc' },
      { name: 'ALB', icon: 'alb' },
      { name: 'Route 53', icon: 'route53' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
      { name: 'Amazon S3', icon: 's3' },
    ],
    summary:
      'Highly available, multi-tier web application architecture designed for resilient traffic handling and automated recovery.',
    problem:
      'Single-instance web deployments create single points of failure, degrade under unpredictable traffic spikes, and expose backend nodes directly without network isolation or automated observability.',
    solution: [
      'Isolated application workloads inside a custom multi-subnet VPC behind an internet-facing Application Load Balancer (ALB).',
      'Attached EC2 Auto Scaling groups with health checks to scale capacity dynamically during load bursts and replace unhealthy nodes automatically.',
      'Configured Amazon Route 53 DNS routing, CloudWatch metrics/alarms for operational visibility, and Amazon S3 for static asset delivery and backups.',
    ],
    architecture: [
      {
        layer: '01 / Edge & DNS',
        component: 'Amazon Route 53',
        detail: 'Routes incoming user traffic reliably to the load-balanced entry point.',
      },
      {
        layer: '02 / Ingress Tier',
        component: 'Application Load Balancer + Security Groups',
        detail: 'Distributes HTTP/HTTPS requests across Availability Zones while restricting direct instance access.',
      },
      {
        layer: '03 / Compute Tier',
        component: 'EC2 Auto Scaling Group (VPC)',
        detail: 'Scales web/application instances horizontally based on CloudWatch utilization thresholds.',
      },
      {
        layer: '04 / Storage & Monitoring',
        component: 'Amazon S3 + CloudWatch',
        detail: 'Offloads static assets and backups to S3 while tracking logs, latency, and instance health.',
      },
    ],
    images: [
      {
        src: '/projects/aws-multi-tier-1.svg',
        alt: 'AWS Cloud Infrastructure overview card',
        label: 'System Overview',
        caption: 'Multi-AZ high-availability web architecture with automated scaling and S3 backups.',
      },
      {
        src: '/projects/aws-multi-tier-2.svg',
        alt: 'AWS Cloud Infrastructure architecture blueprint',
        label: 'Architecture Blueprint',
        caption: 'Traffic flow from Route 53 through ALB into Auto Scaling EC2 fleets and S3/CloudWatch.',
      },
      {
        src: '/projects/aws-multi-tier-3.svg',
        alt: 'AWS Cloud Infrastructure runtime layers',
        label: 'Runtime Layers',
        caption: 'Four-tier separation across DNS, ingress security, elastic compute, and observability.',
      },
    ],
    highlights: [
      'Architected a multi-tier AWS deployment across custom VPC subnets behind an Application Load Balancer (ALB).',
      'Configured Auto Scaling groups to respond to variable load while maintaining uptime.',
      'Set up CloudWatch monitoring, Route 53 DNS routing, and S3 for static asset hosting and backups.',
    ],
  },
  {
    id: 'lims',
    shortLabel: 'LIMS Platform',
    title: 'Laboratory Information Management System (LIMS)',
    category: 'Full Stack',
    roleContext: 'Java Full Stack Engineering',
    stack: ['Java', 'Spring Boot', 'Next.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    techStack: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Docker', icon: 'docker' },
    ],
    summary:
      'Full-stack laboratory management platform spanning 9 functional modules for sample tracking, inventory, and reporting.',
    problem:
      'Manual sample logs and fragmented spreadsheets across laboratory departments cause tracking errors, slow reporting cycles, and lack role-restricted auditability across staff workflows.',
    solution: [
      'Engineered a unified 9-module platform pairing Spring Boot RESTful services with a responsive Next.js and Tailwind CSS frontend.',
      'Designed a normalized PostgreSQL relational schema to track samples, inventory movements, and generated reports reliably.',
      'Implemented Role-Based Access Control (RBAC) and containerized the application stack with Docker for repeatable environments.',
    ],
    architecture: [
      {
        layer: '01 / Presentation',
        component: 'Next.js + Tailwind CSS',
        detail: 'Responsive multi-module interface covering sample intake, inventory, and report dashboards.',
      },
      {
        layer: '02 / Access Control',
        component: 'Role-Based Access Control (RBAC)',
        detail: 'Enforces department and role permissions across all 9 laboratory workflows.',
      },
      {
        layer: '03 / API Core',
        component: 'Java + Spring Boot REST APIs',
        detail: 'Modular business logic, validation, and structured REST endpoints.',
      },
      {
        layer: '04 / Data & Packaging',
        component: 'PostgreSQL + Docker',
        detail: 'ACID-compliant relational storage packaged in Docker containers for portable deployment.',
      },
    ],
    images: [
      {
        src: '/projects/lims-1.svg',
        alt: 'LIMS platform overview visual',
        label: 'System Overview',
        caption: '9-module full-stack laboratory operations workspace with RBAC and Docker packaging.',
      },
      {
        src: '/projects/lims-2.svg',
        alt: 'LIMS architecture diagram',
        label: 'Architecture Blueprint',
        caption: 'Next.js frontend communicating with Spring Boot REST APIs, RBAC guard, and PostgreSQL.',
      },
      {
        src: '/projects/lims-3.svg',
        alt: 'LIMS execution layers',
        label: 'Runtime Layers',
        caption: 'Layered separation across UI, security guard, Spring Boot services, and PostgreSQL.',
      },
    ],
    highlights: [
      'Built Spring Boot RESTful APIs backed by a relational PostgreSQL data model.',
      'Implemented role-based access control (RBAC) and a responsive Next.js + Tailwind CSS interface.',
      'Containerized the full-stack application with Docker for portable deployments.',
    ],
  },
  {
    id: 'wemurz-saas',
    shortLabel: 'WeMurz SaaS',
    title: 'WeMurz – Employee & Event Management System',
    category: 'Full Stack',
    roleContext: 'Enterprise SaaS Development',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT', 'Docker'],
    techStack: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'React', icon: 'react' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'JWT Auth', icon: 'jwt' },
      { name: 'Docker', icon: 'docker' },
    ],
    summary:
      'Enterprise SaaS platform for employee and event operations featuring predictive insights and real-time analytics.',
    problem:
      'Organizations managing distributed teams and events often struggle with disconnected scheduling tools, weak session security, and delayed visibility into operational metrics.',
    solution: [
      'Built Java and Spring Boot backend services backed by MySQL persistence to unify employee directory, event workflows, and real-time analytics.',
      'Secured APIs with stateless JWT authentication and Role-Based Access Control (RBAC) for admin, manager, and staff tiers.',
      'Delivered a React and Tailwind CSS frontend with predictive insights and packaged services in Docker containers.',
    ],
    architecture: [
      {
        layer: '01 / Client SPA',
        component: 'React + Tailwind CSS',
        detail: 'Interactive employee, event, and real-time analytics views.',
      },
      {
        layer: '02 / Auth & Security',
        component: 'JWT + RBAC Filter Chain',
        detail: 'Stateless token verification and role-scoped endpoint authorization.',
      },
      {
        layer: '03 / Backend Services',
        component: 'Java + Spring Boot',
        detail: 'Handles workforce workflows, event scheduling, and predictive insight aggregation.',
      },
      {
        layer: '04 / Database & Containers',
        component: 'MySQL + Docker',
        detail: 'Structured relational persistence running inside containerized services.',
      },
    ],
    images: [
      {
        src: '/projects/wemurz-saas-1.svg',
        alt: 'WeMurz SaaS platform overview',
        label: 'System Overview',
        caption: 'Enterprise workforce and event management SaaS with real-time analytics.',
      },
      {
        src: '/projects/wemurz-saas-2.svg',
        alt: 'WeMurz SaaS architecture diagram',
        label: 'Architecture Blueprint',
        caption: 'React dashboard authenticated via JWT tokens into Spring Boot and MySQL.',
      },
      {
        src: '/projects/wemurz-saas-3.svg',
        alt: 'WeMurz SaaS runtime layers',
        label: 'Runtime Layers',
        caption: 'End-to-end SaaS stack from React UI and JWT/RBAC through containerized MySQL.',
      },
    ],
    highlights: [
      'Developed Java & Spring Boot backend services with MySQL persistence, JWT authentication, and RBAC.',
      'Built a responsive React and Tailwind CSS frontend interface.',
      'Packaged services in Docker containers for streamlined deployment.',
    ],
  },
  {
    id: 'serverless-file-pipeline',
    shortLabel: 'Serverless Flow',
    title: 'Event-Driven Serverless File Processing System',
    category: 'Cloud & DevOps',
    roleContext: 'Serverless Cloud Architecture',
    stack: ['AWS Lambda', 'S3', 'SQS', 'SNS', 'Python', 'CloudWatch', 'IAM'],
    techStack: [
      { name: 'AWS Lambda', icon: 'lambda' },
      { name: 'Amazon S3', icon: 's3' },
      { name: 'SQS & SNS', icon: 'sqs' },
      { name: 'Python', icon: 'python' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
      { name: 'IAM Policies', icon: 'iam' },
    ],
    summary:
      'Fault-tolerant asynchronous file ingestion and transformation pipeline built on decoupled AWS serverless primitives.',
    problem:
      'Synchronous file processing pipelines block user requests, drop payloads during ingestion spikes, and incur idle compute costs when traffic is intermittent.',
    solution: [
      'Decoupled file uploads from processing using S3 event triggers feeding an Amazon SQS buffer queue.',
      'Implemented stateless Python AWS Lambda transformation workers with SNS completion/failure notifications.',
      'Scoped execution permissions with least-privilege IAM policies and tracked execution health in CloudWatch.',
    ],
    architecture: [
      {
        layer: '01 / Ingestion',
        component: 'Amazon S3 Event Trigger',
        detail: 'Captures incoming file uploads and emits object-creation events automatically.',
      },
      {
        layer: '02 / Buffering',
        component: 'Amazon SQS Queue',
        detail: 'Absorbs traffic bursts, decouples producers from workers, and enables retry resilience.',
      },
      {
        layer: '03 / Processing',
        component: 'AWS Lambda (Python)',
        detail: 'Executes asynchronous file parsing and data transformation on demand.',
      },
      {
        layer: '04 / Governance & Alerts',
        component: 'SNS + CloudWatch + IAM',
        detail: 'Publishes status alerts via SNS, monitors logs in CloudWatch, and enforces least-privilege IAM.',
      },
    ],
    images: [
      {
        src: '/projects/serverless-file-pipeline-1.svg',
        alt: 'Serverless file processing overview',
        label: 'System Overview',
        caption: 'Asynchronous, event-driven serverless file ingestion and transformation system.',
      },
      {
        src: '/projects/serverless-file-pipeline-2.svg',
        alt: 'Serverless file processing architecture diagram',
        label: 'Architecture Blueprint',
        caption: 'Decoupled flow: S3 Ingestion -> SQS Queue -> Python Lambda -> SNS & CloudWatch.',
      },
      {
        src: '/projects/serverless-file-pipeline-3.svg',
        alt: 'Serverless file processing execution layers',
        label: 'Runtime Layers',
        caption: 'Zero-idle serverless layers secured with least-privilege IAM policies.',
      },
    ],
    highlights: [
      'Orchestrated S3 upload triggers into SQS queues processed asynchronously by Python Lambda functions.',
      'Added SNS alerting, CloudWatch observability, and least-privilege IAM execution policies.',
    ],
  },
  {
    id: 'sscmr-portal',
    shortLabel: 'SSCMR Portal',
    title: 'Institutional Web Portal (SSCMR)',
    category: 'Full Stack',
    roleContext: 'Production Web Engineering',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'NGINX', 'Docker'],
    techStack: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'NGINX', icon: 'nginx' },
      { name: 'Docker', icon: 'docker' },
    ],
    summary:
      'Live institutional web portal and academic admissions management system with automated transactional email workflows.',
    problem:
      'Prospective applicants lacked a streamlined online admissions portal with instant status confirmation, while staff needed reliable automated email notifications in production.',
    solution: [
      'Built a type-safe Next.js, TypeScript, and Node.js portal with a responsive Tailwind CSS interface for students and administrators.',
      'Integrated an academic admissions workflow connected to a transactional Email API for automated confirmation and alerts.',
      'Deployed to production on Linux behind an NGINX reverse proxy inside Docker containers.',
    ],
    architecture: [
      {
        layer: '01 / Reverse Proxy',
        component: 'NGINX on Linux',
        detail: 'Handles incoming HTTP routing, TLS termination, and request proxying.',
      },
      {
        layer: '02 / Web Application',
        component: 'Next.js + TypeScript + Tailwind CSS',
        detail: 'Fast, responsive institutional pages and admissions forms.',
      },
      {
        layer: '03 / Admissions API',
        component: 'Node.js + Transactional Email API',
        detail: 'Processes submissions and triggers automated confirmation emails.',
      },
      {
        layer: '04 / Container Runtime',
        component: 'Docker on Linux Host',
        detail: 'Isolates application dependencies for predictable production uptime.',
      },
    ],
    images: [
      {
        src: '/projects/sscmr-portal-1.svg',
        alt: 'SSCMR portal overview',
        label: 'System Overview',
        caption: 'Live institutional web portal and automated admissions platform.',
      },
      {
        src: '/projects/sscmr-portal-2.svg',
        alt: 'SSCMR portal architecture blueprint',
        label: 'Architecture Blueprint',
        caption: 'NGINX reverse proxy -> Next.js TypeScript SSR -> Node.js Admissions & Email API.',
      },
      {
        src: '/projects/sscmr-portal-3.svg',
        alt: 'SSCMR portal runtime layers',
        label: 'Runtime Layers',
        caption: 'Production Linux + NGINX + Docker deployment stack.',
      },
    ],
    highlights: [
      'Developed the full-stack portal using Next.js, TypeScript, and Node.js with a responsive Tailwind CSS UI.',
      'Built admissions workflows with automated notifications via a transactional Email API.',
      'Deployed on Linux using NGINX reverse proxy and Docker.',
    ],
  },
  {
    id: 'gcp-cicd',
    shortLabel: 'GCP CI/CD',
    title: 'GCP Containerized CI/CD Pipeline',
    category: 'Cloud & DevOps',
    roleContext: 'CI/CD & Cloud Governance',
    stack: ['Google Cloud Build', 'Artifact Registry', 'Docker', 'IAM'],
    techStack: [
      { name: 'Google Cloud', icon: 'gcp' },
      { name: 'Cloud Build', icon: 'cloudbuild' },
      { name: 'Artifact Registry', icon: 'artifact-registry' },
      { name: 'Docker', icon: 'docker' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'Git', icon: 'git' },
    ],
    summary:
      'Automated container build and registry delivery pipeline on Google Cloud Platform with strict IAM governance.',
    problem:
      'Manual container builds and overly permissive service accounts introduce configuration drift between developer machines and create security risks in image registries.',
    solution: [
      'Automated container image builds and validation directly in Google Cloud Build triggered from source updates.',
      'Standardized application packaging with Docker and pushed immutable, versioned artifacts to Google Artifact Registry.',
      'Enforced IAM least-privilege roles across build and registry service accounts.',
    ],
    architecture: [
      {
        layer: '01 / Source Control',
        component: 'Git Commit Trigger',
        detail: 'Initiates automated pipeline runs on branch updates.',
      },
      {
        layer: '02 / Build Automation',
        component: 'Google Cloud Build',
        detail: 'Executes declarative build steps and container image packaging.',
      },
      {
        layer: '03 / Container Packaging',
        component: 'Docker',
        detail: 'Produces reproducible runtime images across environments.',
      },
      {
        layer: '04 / Registry & Security',
        component: 'Artifact Registry + Least-Privilege IAM',
        detail: 'Stores versioned images with tightly scoped IAM permissions.',
      },
    ],
    images: [
      {
        src: '/projects/gcp-cicd-1.svg',
        alt: 'GCP CI/CD pipeline overview',
        label: 'System Overview',
        caption: 'Automated Google Cloud Build and Artifact Registry delivery workflow.',
      },
      {
        src: '/projects/gcp-cicd-2.svg',
        alt: 'GCP CI/CD architecture blueprint',
        label: 'Architecture Blueprint',
        caption: 'Git Trigger -> Cloud Build -> Docker Image -> IAM-scoped Artifact Registry.',
      },
      {
        src: '/projects/gcp-cicd-3.svg',
        alt: 'GCP CI/CD runtime layers',
        label: 'Runtime Layers',
        caption: 'Pipeline governance across triggers, container builds, and IAM controls.',
      },
    ],
    highlights: [
      'Configured automated builds in Google Cloud Build pushing versioned images to Artifact Registry.',
      'Containerized workloads with Docker and enforced least-privilege IAM roles across pipeline stages.',
    ],
  },
  {
    id: 'wildfire-iot',
    shortLabel: 'Wildfire IoT',
    title: 'IoT-Based Wildfire Detection & Alert System',
    category: 'IoT & Data',
    roleContext: 'Embedded & IoT Systems Engineering',
    stack: ['ESP32', 'C++', 'GPS', 'GSM (SIM900)', 'Cloud Telemetry'],
    techStack: [
      { name: 'ESP32 MCU', icon: 'cpu' },
      { name: 'C++ Firmware', icon: 'htmlcss' },
      { name: 'GPS Module', icon: 'route53' },
      { name: 'GSM SIM900', icon: 'apigateway' },
      { name: 'Cloud Telemetry', icon: 'cloudwatch' },
    ],
    summary:
      'Autonomous edge IoT hardware node for early wildfire detection, GPS localization, and GSM emergency alerting.',
    problem:
      'Remote forest zones lack fixed broadband connectivity, delaying wildfire detection and leaving responders without exact coordinates or historical sensor trends.',
    solution: [
      'Engineered an autonomous ESP32 microcontroller node running C++ firmware to continuously sample multi-sensor environmental telemetry.',
      'Integrated GPS positioning and GSM (SIM900) cellular alerting to broadcast immediate hazard alerts with exact coordinates.',
      'Implemented cloud data logging for real-time monitoring and historical trend analysis, validated for field deployment.',
    ],
    architecture: [
      {
        layer: '01 / Sensing Layer',
        component: 'Environmental & Fire Sensors',
        detail: 'Captures continuous temperature, smoke, and ambient hazard readings.',
      },
      {
        layer: '02 / Edge Compute',
        component: 'ESP32 + C++ Firmware',
        detail: 'Evaluates sensor thresholds locally at the edge with low power overhead.',
      },
      {
        layer: '03 / Positioning & Alerting',
        component: 'GPS + GSM (SIM900)',
        detail: 'Attaches coordinates and dispatches cellular emergency alerts off-grid.',
      },
      {
        layer: '04 / Cloud Telemetry',
        component: 'Remote Cloud Logging',
        detail: 'Persists telemetry streams for live monitoring and historical incident review.',
      },
    ],
    images: [
      {
        src: '/projects/wildfire-iot-1.svg',
        alt: 'Wildfire IoT detection overview',
        label: 'System Overview',
        caption: 'Field-validated autonomous ESP32 wildfire detection and GPS/GSM alert node.',
      },
      {
        src: '/projects/wildfire-iot-2.svg',
        alt: 'Wildfire IoT architecture diagram',
        label: 'Architecture Blueprint',
        caption: 'Sensors -> ESP32 C++ Edge Logic -> GPS/GSM SIM900 Alerts & Cloud Logging.',
      },
      {
        src: '/projects/wildfire-iot-3.svg',
        alt: 'Wildfire IoT system layers',
        label: 'Runtime Layers',
        caption: 'Hardware-to-cloud pipeline spanning sensing, edge firmware, GSM, and telemetry.',
      },
    ],
    highlights: [
      'Programmed multi-sensor telemetry acquisition on ESP32 microcontrollers in C++.',
      'Integrated GPS positioning, GSM (SIM900) alerting, and cloud data logging for field-validated real-time monitoring.',
    ],
  },
  {
    id: 'aws-csv-analytics',
    shortLabel: 'CSV Analytics',
    title: 'AWS CSV Data Pipeline & Analytics',
    category: 'IoT & Data',
    roleContext: 'Serverless Data Engineering',
    stack: ['S3', 'AWS Lambda', 'AWS Glue', 'Athena', 'QuickSight'],
    techStack: [
      { name: 'Amazon S3', icon: 's3' },
      { name: 'AWS Lambda', icon: 'lambda' },
      { name: 'AWS Glue', icon: 'glue' },
      { name: 'Athena', icon: 'postgresql' },
      { name: 'QuickSight', icon: 'quicksight' },
    ],
    summary:
      'Serverless ETL and BI analytics pipeline transforming raw CSV ingestion into interactive dashboards.',
    problem:
      'Raw CSV exports stored ad hoc require heavy manual cleanup before analysts can run SQL queries or build repeatable business intelligence dashboards.',
    solution: [
      'Automated raw CSV ingestion and preprocessing using Amazon S3 triggers, AWS Lambda, and AWS Glue ETL workflows.',
      'Registered structured schemas in the AWS Glue Data Catalog to enable serverless SQL querying via Amazon Athena.',
      'Connected curated query outputs to Amazon QuickSight for interactive visual analytics.',
    ],
    architecture: [
      {
        layer: '01 / Data Lake Landing',
        component: 'Amazon S3',
        detail: 'Receives raw CSV files and triggers downstream serverless processing.',
      },
      {
        layer: '02 / Transformation & Catalog',
        component: 'AWS Lambda + AWS Glue Data Catalog',
        detail: 'Cleans, transforms, and indexes datasets with discoverable table schemas.',
      },
      {
        layer: '03 / Query Engine',
        component: 'Amazon Athena',
        detail: 'Runs serverless ad-hoc SQL analytics directly over S3 datasets.',
      },
      {
        layer: '04 / BI Layer',
        component: 'Amazon QuickSight',
        detail: 'Renders interactive charts and operational insights without managing BI servers.',
      },
    ],
    images: [
      {
        src: '/projects/aws-csv-analytics-1.svg',
        alt: 'AWS CSV analytics pipeline overview',
        label: 'System Overview',
        caption: 'End-to-end serverless ETL and QuickSight BI analytics workflow on AWS.',
      },
      {
        src: '/projects/aws-csv-analytics-2.svg',
        alt: 'AWS CSV analytics architecture diagram',
        label: 'Architecture Blueprint',
        caption: 'S3 Raw CSV -> Lambda & Glue Catalog -> Athena SQL -> QuickSight Dashboards.',
      },
      {
        src: '/projects/aws-csv-analytics-3.svg',
        alt: 'AWS CSV analytics runtime layers',
        label: 'Runtime Layers',
        caption: 'Serverless data lake, catalog, SQL query engine, and visualization tiers.',
      },
    ],
    highlights: [
      'Automated ingestion and transformation using S3, AWS Lambda, and AWS Glue.',
      'Cataloged datasets in Glue Data Catalog, queried via Amazon Athena, and visualized in Amazon QuickSight.',
    ],
  },
  {
    id: 'aws-video-streaming',
    shortLabel: 'Video Streaming',
    title: 'AWS Video Streaming Platform',
    category: 'Cloud & DevOps',
    roleContext: 'Media Delivery & CDN Architecture',
    stack: ['AWS', 'S3', 'CloudFront', 'EC2', 'IAM', 'CloudWatch'],
    techStack: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Amazon S3', icon: 's3' },
      { name: 'CloudFront', icon: 'cloudfront' },
      { name: 'Amazon EC2', icon: 'ec2' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
    ],
    summary:
      'Designed a scalable video delivery architecture using Amazon S3 for storage and CloudFront for global content distribution, with secure access controls and monitoring.',
    overview:
      'A cloud-based media distribution architecture designed to separate durable video object storage from edge caching and control-plane compute. Amazon S3 serves as the private media origin, Amazon CloudFront handles global edge delivery, EC2 supports application and media control workflows, IAM enforces scoped access, and CloudWatch centralizes operational metrics and logs.',
    problem:
      'Serving large video assets directly from single-region compute servers creates bandwidth bottlenecks, high latency for geographically distributed viewers, and direct exposure of origin storage buckets.',
    objectives: [
      'Separate durable object storage (Amazon S3) from global viewer distribution (Amazon CloudFront).',
      'Restrict direct public access to S3 buckets using CloudFront Origin Access Controls and IAM policies.',
      'Support control-plane application or media prep tasks on Amazon EC2.',
      'Track edge delivery health, request activity, and origin errors in Amazon CloudWatch.',
    ],
    solution: [
      'Stored source video assets in private Amazon S3 buckets with bucket access restricted via IAM and CloudFront distribution rules.',
      'Configured Amazon CloudFront edge caching to serve segmented media payloads closer to end users and reduce origin load.',
      'Paired Amazon EC2 compute with CloudWatch logs and alarms to oversee application endpoints and distribution metrics.',
    ],
    architecture: [
      {
        layer: '01 / Storage Origin',
        component: 'Amazon S3 (Private Media Bucket)',
        detail: 'Stores video assets durably with direct public object access disabled.',
      },
      {
        layer: '02 / Global Edge CDN',
        component: 'Amazon CloudFront',
        detail: 'Distributes and caches video streams globally from edge locations.',
      },
      {
        layer: '03 / Application & Control',
        component: 'Amazon EC2 + IAM',
        detail: 'Hosts backend metadata/control endpoints under least-privilege IAM roles.',
      },
      {
        layer: '04 / Observability',
        component: 'Amazon CloudWatch',
        detail: 'Collects access metrics, distribution health signals, and EC2 logs.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Media Ingestion',
        detail: 'Video assets are uploaded to a private Amazon S3 origin bucket governed by IAM permissions.',
      },
      {
        step: '02',
        title: 'Edge Distribution Setup',
        detail: 'Amazon CloudFront connects to the S3 origin with access controls to cache media across edge locations.',
      },
      {
        step: '03',
        title: 'Application Integration',
        detail: 'EC2 application endpoints resolve authorized media URLs and serve viewer playback metadata.',
      },
      {
        step: '04',
        title: 'Monitoring & Alerts',
        detail: 'CloudWatch tracks distribution request rates, error ratios, and EC2 instance telemetry.',
      },
    ],
    features: [
      'Private S3 media storage paired with global CloudFront edge delivery.',
      'Least-privilege IAM role and bucket access enforcement.',
      'EC2 control-plane integration for media catalog and delivery management.',
      'Centralized CloudWatch metrics and log visibility.',
    ],
    images: [
      {
        src: '/images/projects/aws-video-streaming/cover.webp',
        alt: 'AWS Video Streaming Platform cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — Amazon S3 and CloudFront global video delivery workflow.',
      },
      {
        src: '/images/projects/aws-video-streaming/architecture.webp',
        alt: 'AWS Video Streaming Platform architecture diagram',
        label: 'Architecture Diagram',
        caption: 'S3 Private Origin -> CloudFront CDN -> EC2 & IAM Control -> CloudWatch Monitoring.',
      },
      {
        src: '/images/projects/aws-video-streaming/gallery/runtime.webp',
        alt: 'AWS Video Streaming Platform runtime layers',
        label: 'Runtime Layers',
        caption: 'Four-layer separation across origin storage, edge CDN, compute, and monitoring.',
      },
    ],
    architectureSvg: '/projects/aws-video-streaming-2.svg',
    workflowImage: {
      src: '/images/projects/aws-video-streaming/workflow.webp',
      alt: 'AWS Video Streaming Platform workflow diagram',
      label: 'Workflow Sequence',
      caption: 'Four-step execution sequence across S3 ingestion, CloudFront edge delivery, EC2 control, and CloudWatch.',
    },
    highlights: [
      'Architected S3 origin storage and CloudFront global distribution for low-latency video streaming.',
      'Enforced IAM access controls alongside EC2 control endpoints and CloudWatch monitoring.',
    ],
    isPlaceholderVisuals: true,
  },
  {
    id: 'aws-ecs-fargate-cicd',
    shortLabel: 'ECS Fargate CI/CD',
    title: 'AWS ECS Fargate CI/CD Pipeline',
    category: 'Cloud & DevOps',
    roleContext: 'Serverless Container Delivery',
    stack: ['AWS ECS', 'Fargate', 'ECR', 'Docker', 'GitHub Actions', 'ALB', 'IAM'],
    techStack: [
      { name: 'Amazon ECS', icon: 'ecs' },
      { name: 'AWS Fargate', icon: 'fargate' },
      { name: 'Amazon ECR', icon: 'ecr' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'github-actions' },
      { name: 'ALB', icon: 'alb' },
      { name: 'IAM Policies', icon: 'iam' },
    ],
    summary:
      'Built an automated container deployment pipeline using GitHub Actions, Amazon ECR and ECS Fargate, enabling scalable containerized application deployment.',
    overview:
      'A continuous integration and delivery pipeline for containerized applications running without EC2 host management. GitHub Actions automates Docker builds and pushes versioned images to Amazon ECR, then updates Amazon ECS task definitions and services running on AWS Fargate behind an Application Load Balancer.',
    problem:
      'Manually building container images, logging into registries, and managing underlying EC2 container hosts creates deployment friction, environment inconsistency, and operational patching overhead.',
    objectives: [
      'Automate Docker build and push steps directly from GitHub Actions.',
      'Store versioned container artifacts securely in Amazon ECR.',
      'Run serverless containers on ECS Fargate behind an Application Load Balancer (ALB).',
      'Scope CI/CD and ECS task permissions with least-privilege IAM roles.',
    ],
    solution: [
      'Authored GitHub Actions workflows to build Docker images on repository pushes and push tagged artifacts to Amazon ECR.',
      'Configured Amazon ECS services on AWS Fargate launch type so container tasks scale without provisioning EC2 host fleets.',
      'Placed an Application Load Balancer in front of ECS tasks with health checks and IAM task execution roles.',
    ],
    architecture: [
      {
        layer: '01 / CI Automation',
        component: 'GitHub Actions + Docker',
        detail: 'Triggers on code commits to build reproducible Docker container images.',
      },
      {
        layer: '02 / Container Registry',
        component: 'Amazon ECR',
        detail: 'Stores tagged application images with IAM-authenticated push/pull permissions.',
      },
      {
        layer: '03 / Serverless Orchestration',
        component: 'Amazon ECS on AWS Fargate',
        detail: 'Runs and rolls out container task revisions without managing EC2 nodes.',
      },
      {
        layer: '04 / Ingress & IAM',
        component: 'Application Load Balancer + IAM',
        detail: 'Routes viewer requests to healthy Fargate tasks under scoped IAM execution roles.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Commit & Docker Build',
        detail: 'Push to the repository triggers GitHub Actions to build and tag the Docker image.',
      },
      {
        step: '02',
        title: 'Publish to Amazon ECR',
        detail: 'GitHub Actions authenticates via IAM and pushes the new image tag to Amazon ECR.',
      },
      {
        step: '03',
        title: 'Register Task Definition',
        detail: 'Workflow updates the ECS task definition referencing the newly pushed ECR image URI.',
      },
      {
        step: '04',
        title: 'ECS Fargate Rollout & ALB Routing',
        detail: 'ECS deploys updated Fargate tasks and shifts ALB target group traffic once health checks pass.',
      },
    ],
    features: [
      'Zero-touch CI/CD from GitHub commit to running ECS Fargate service.',
      'Serverless container compute eliminating EC2 host maintenance.',
      'Immutable image tagging in Amazon ECR.',
      'ALB health-checked routing and scoped IAM execution policies.',
    ],
    images: [
      {
        src: '/images/projects/aws-ecs-fargate/cover.webp',
        alt: 'AWS ECS Fargate CI/CD Pipeline cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — GitHub Actions to ECR and ECS Fargate pipeline.',
      },
      {
        src: '/images/projects/aws-ecs-fargate/architecture.webp',
        alt: 'AWS ECS Fargate CI/CD Pipeline architecture diagram',
        label: 'Architecture Diagram',
        caption: 'GitHub Actions -> Docker Build -> Amazon ECR -> ECS Fargate behind ALB.',
      },
      {
        src: '/images/projects/aws-ecs-fargate/gallery/runtime.webp',
        alt: 'AWS ECS Fargate CI/CD Pipeline runtime layers',
        label: 'Runtime Layers',
        caption: 'CI automation, image registry, serverless task orchestration, and ALB ingress.',
      },
    ],
    architectureSvg: '/projects/aws-ecs-fargate-cicd-2.svg',
    workflowImage: {
      src: '/images/projects/aws-ecs-fargate/pipeline.webp',
      alt: 'AWS ECS Fargate CI/CD Pipeline execution flow',
      label: 'CI/CD Pipeline',
      caption: 'Automated GitHub Actions -> ECR image push -> ECS Fargate rollout -> ALB health routing.',
    },
    highlights: [
      'Automated Docker image builds and Amazon ECR pushes via GitHub Actions workflows.',
      'Deployed scalable containerized services on AWS ECS Fargate behind an ALB with IAM controls.',
    ],
    isPlaceholderVisuals: true,
  },
  {
    id: 'aws-lamp-stack',
    shortLabel: 'LAMP Stack EC2',
    title: 'AWS LAMP Stack Deployment',
    category: 'Cloud & DevOps',
    roleContext: 'Linux Server & Web Provisioning',
    stack: ['AWS EC2', 'Ubuntu', 'Apache', 'MySQL', 'PHP', 'WordPress', 'Security Groups'],
    techStack: [
      { name: 'AWS EC2', icon: 'ec2' },
      { name: 'Ubuntu Linux', icon: 'ubuntu' },
      { name: 'Apache HTTP', icon: 'apache' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PHP', icon: 'php' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'Security Groups', icon: 'security-group' },
    ],
    summary:
      'Automated the deployment of a LAMP stack on an Ubuntu EC2 instance, including database provisioning, web server configuration and WordPress installation.',
    overview:
      'An automated Linux web-stack provisioning setup targeting an Ubuntu Amazon EC2 instance. Covers network firewall hardening through AWS Security Groups, installation and configuration of Apache, MySQL, and PHP extensions, database schema creation, and automated WordPress setup.',
    problem:
      'Manual installation of Linux, Apache, MySQL, PHP, and WordPress packages often introduces inconsistent PHP module dependencies, unsecured database defaults, and misconfigured virtual hosts.',
    objectives: [
      'Provision an Ubuntu EC2 compute instance protected by least-required Security Group rules.',
      'Automate installation of Apache HTTP Server, MySQL, and PHP runtime packages.',
      'Create dedicated MySQL database credentials and initialize WordPress configuration.',
      'Standardize server setup so clean deployments can be reproduced reliably.',
    ],
    solution: [
      'Configured EC2 Security Groups to permit only required web traffic (HTTP/HTTPS) and controlled SSH administration.',
      'Automated package provisioning for Apache, MySQL, PHP, and required extensions on Ubuntu Linux.',
      'Scripted MySQL database/user initialization and Apache virtual-host setup for WordPress delivery.',
    ],
    architecture: [
      {
        layer: '01 / Network Perimeter',
        component: 'AWS Security Groups',
        detail: 'Controls inbound HTTP/HTTPS and restricted SSH access at the EC2 boundary.',
      },
      {
        layer: '02 / Operating System',
        component: 'Ubuntu on Amazon EC2',
        detail: 'Provides the cloud virtual machine runtime and automated setup execution environment.',
      },
      {
        layer: '03 / Web & Application',
        component: 'Apache + PHP + WordPress',
        detail: 'Serves dynamic PHP requests and WordPress content through configured virtual hosts.',
      },
      {
        layer: '04 / Relational Data',
        component: 'MySQL Database',
        detail: 'Persists WordPress posts, metadata, and user tables with dedicated DB credentials.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'EC2 & Security Group Setup',
        detail: 'Launch Ubuntu EC2 instance and attach Security Group rules allowing web and SSH ports.',
      },
      {
        step: '02',
        title: 'LAMP Package Provisioning',
        detail: 'Automated script installs Apache, MySQL server, PHP, and WordPress runtime extensions.',
      },
      {
        step: '03',
        title: 'MySQL Initialization',
        detail: 'Provision the WordPress database, dedicated user, and privilege bindings.',
      },
      {
        step: '04',
        title: 'WordPress Configuration',
        detail: 'Deploy WordPress files, wire wp-config database parameters, and restart Apache.',
      },
    ],
    features: [
      'Repeatable LAMP stack provisioning on Ubuntu EC2.',
      'Automated MySQL database and user setup.',
      'Configured Apache virtual hosts with PHP WordPress integration.',
      'Security Group firewall rules scoping inbound instance traffic.',
    ],
    images: [
      {
        src: '/images/projects/aws-lamp-stack/cover.webp',
        alt: 'AWS LAMP Stack Deployment cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — Automated Ubuntu EC2 LAMP + WordPress provisioning.',
      },
      {
        src: '/images/projects/aws-lamp-stack/architecture.webp',
        alt: 'AWS LAMP Stack Deployment architecture diagram',
        label: 'Architecture Diagram',
        caption: 'Security Groups -> Ubuntu EC2 -> Apache & PHP -> MySQL & WordPress.',
      },
      {
        src: '/images/projects/aws-lamp-stack/gallery/runtime.webp',
        alt: 'AWS LAMP Stack Deployment runtime layers',
        label: 'Runtime Layers',
        caption: 'Network security, Ubuntu OS, Apache/PHP runtime, and MySQL persistence.',
      },
    ],
    architectureSvg: '/projects/aws-lamp-stack-2.svg',
    highlights: [
      'Automated Ubuntu EC2 LAMP provisioning covering Apache, MySQL, PHP, and WordPress.',
      'Configured MySQL database initialization and scoped EC2 Security Group ingress rules.',
    ],
    isPlaceholderVisuals: true,
  },
  {
    id: 'aws-lambda-ec2-automation',
    shortLabel: 'Lambda EC2 Auto',
    title: 'AWS Lambda EC2 Automation',
    category: 'Cloud & DevOps',
    roleContext: 'Serverless Infrastructure Automation',
    stack: ['AWS Lambda', 'EC2', 'EventBridge', 'IAM', 'CloudWatch', 'Python'],
    techStack: [
      { name: 'AWS Lambda', icon: 'lambda' },
      { name: 'Amazon EC2', icon: 'ec2' },
      { name: 'EventBridge', icon: 'eventbridge' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
      { name: 'Python', icon: 'python' },
    ],
    summary:
      'Developed serverless automation workflows to manage EC2 infrastructure using AWS Lambda, event-driven triggers and IAM permissions.',
    overview:
      'An event-driven operational automation system that eliminates manual EC2 instance lifecycle management. Scheduled or state-change rules in Amazon EventBridge invoke Python AWS Lambda functions (via AWS SDK) under scoped IAM execution roles to start, stop, or inspect tagged EC2 instances while streaming logs to CloudWatch.',
    problem:
      'Non-production EC2 instances left running continuously waste cloud spend, and manual start/stop routines or ad-hoc cron servers introduce human error and extra maintenance.',
    objectives: [
      'Automate EC2 start/stop/management operations on schedule or event triggers.',
      'Execute serverless Python automation logic in AWS Lambda with zero persistent control servers.',
      'Enforce strict least-privilege IAM permissions limited to targeted EC2 actions.',
      'Capture execution logs and invocation alerts in Amazon CloudWatch.',
    ],
    solution: [
      'Built Python AWS Lambda handlers targeting tagged EC2 instances programmatically.',
      'Connected Amazon EventBridge schedules and instance-state event rules to invoke Lambda automatically.',
      'Scoped execution with custom IAM policies and logged every action outcome in CloudWatch.',
    ],
    architecture: [
      {
        layer: '01 / Event Trigger',
        component: 'Amazon EventBridge',
        detail: 'Fires cron schedules or EC2 state-change event rules automatically.',
      },
      {
        layer: '02 / Serverless Logic',
        component: 'AWS Lambda (Python)',
        detail: 'Runs stateless EC2 control logic filtering instances by tags and environment rules.',
      },
      {
        layer: '03 / Access Governance',
        component: 'IAM Execution Role',
        detail: 'Grants scoped EC2 describe/start/stop permissions and CloudWatch logging rights.',
      },
      {
        layer: '04 / Target & Audit',
        component: 'Amazon EC2 + CloudWatch Logs',
        detail: 'Applies lifecycle actions to EC2 fleets and audits every run in CloudWatch.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'EventBridge Rule Trigger',
        detail: 'Scheduled rule or infrastructure event invokes the target Lambda automation function.',
      },
      {
        step: '02',
        title: 'IAM Role Assumption',
        detail: 'Lambda executes with a least-privilege IAM role authorizing scoped EC2 API calls.',
      },
      {
        step: '03',
        title: 'Python EC2 Evaluation',
        detail: 'Python handler inspects instance tags/states and issues start, stop, or management calls.',
      },
      {
        step: '04',
        title: 'CloudWatch Logging',
        detail: 'Execution results and affected instance IDs are recorded in CloudWatch Logs.',
      },
    ],
    features: [
      'Serverless EC2 lifecycle automation with zero control-plane servers.',
      'EventBridge schedule and state-driven trigger support.',
      'Least-privilege IAM role boundaries for EC2 operations.',
      'Full execution audit trail in Amazon CloudWatch.',
    ],
    images: [
      {
        src: '/images/projects/aws-lambda-ec2/cover.webp',
        alt: 'AWS Lambda EC2 Automation cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — EventBridge and Python Lambda EC2 lifecycle workflow.',
      },
      {
        src: '/images/projects/aws-lambda-ec2/architecture.webp',
        alt: 'AWS Lambda EC2 Automation architecture diagram',
        label: 'Architecture Diagram',
        caption: 'EventBridge Rule -> Python Lambda -> IAM Role -> EC2 Fleet & CloudWatch.',
      },
      {
        src: '/images/projects/aws-lambda-ec2/gallery/runtime.webp',
        alt: 'AWS Lambda EC2 Automation runtime layers',
        label: 'Runtime Layers',
        caption: 'Event routing, serverless Python compute, IAM control, and audit logging.',
      },
    ],
    architectureSvg: '/projects/aws-lambda-ec2-automation-2.svg',
    highlights: [
      'Built Python AWS Lambda workflows triggered by EventBridge to automate EC2 instance management.',
      'Applied least-privilege IAM execution roles and centralized audit logs in CloudWatch.',
    ],
    isPlaceholderVisuals: true,
  },
  {
    id: 'aws-codedeploy-pipeline',
    shortLabel: 'CodeDeploy CI/CD',
    title: 'AWS CI/CD Pipeline with CodeDeploy',
    category: 'Cloud & DevOps',
    roleContext: 'Automated EC2 Release Engineering',
    stack: ['AWS CodeDeploy', 'CodeBuild', 'EC2', 'GitHub', 'IAM', 'AppSpec', 'Shell Scripting'],
    techStack: [
      { name: 'CodeDeploy', icon: 'codedeploy' },
      { name: 'CodeBuild', icon: 'codebuild' },
      { name: 'Amazon EC2', icon: 'ec2' },
      { name: 'GitHub', icon: 'github' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'AppSpec', icon: 'appspec' },
      { name: 'Shell Scripts', icon: 'bash' },
    ],
    summary:
      'Implemented automated application deployment to EC2 using CI/CD pipelines, deployment lifecycle hooks and shell scripts.',
    overview:
      'An automated EC2 release pipeline integrating GitHub source control, AWS CodeBuild artifact packaging, and AWS CodeDeploy deployment orchestration. Declarative AppSpec specifications coordinate shell-script lifecycle hooks across EC2 target instances under IAM service and instance profile roles.',
    problem:
      'Deploying code to EC2 instances via manual SSH sessions and ad-hoc file copies creates version drift, inconsistent service restarts, and no structured lifecycle hooks or rollback flow.',
    objectives: [
      'Automate build and artifact preparation with AWS CodeBuild from GitHub commits.',
      'Standardize EC2 deployment steps using CodeDeploy AppSpec lifecycle hooks.',
      'Script dependency checks, service restarts, and validation via shell scripts.',
      'Enforce IAM service roles and EC2 instance profile permissions cleanly.',
    ],
    solution: [
      'Connected GitHub source repositories with AWS CodeBuild to compile and bundle deployment artifacts.',
      'Defined AppSpec deployment specifications mapping artifact destinations and ordered lifecycle hooks.',
      'Wrote shell scripts for BeforeInstall, AfterInstall, ApplicationStart, and ValidateService stages on EC2.',
    ],
    architecture: [
      {
        layer: '01 / Source Repository',
        component: 'GitHub',
        detail: 'Hosts application code, buildspec instructions, AppSpec file, and lifecycle scripts.',
      },
      {
        layer: '02 / Build & Packaging',
        component: 'AWS CodeBuild',
        detail: 'Compiles application code and outputs versioned deployment bundles.',
      },
      {
        layer: '03 / Deployment Engine',
        component: 'AWS CodeDeploy + AppSpec',
        detail: 'Coordinates staged deployments and executes AppSpec lifecycle hooks.',
      },
      {
        layer: '04 / Target Compute',
        component: 'Amazon EC2 + Shell Scripts + IAM',
        detail: 'Runs CodeDeploy agent and shell scripts on tagged EC2 instances via IAM roles.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'GitHub Push & Build',
        detail: 'Changes pushed to GitHub trigger CodeBuild to package the application and AppSpec bundle.',
      },
      {
        step: '02',
        title: 'CodeDeploy Revision Trigger',
        detail: 'CodeDeploy targets tagged EC2 instances running the CodeDeploy agent.',
      },
      {
        step: '03',
        title: 'AppSpec Lifecycle Hooks',
        detail: 'Shell scripts execute pre-install prep, file placement, service startup, and validation.',
      },
      {
        step: '04',
        title: 'Service Verification',
        detail: 'ValidateService confirms application health before marking deployment complete.',
      },
    ],
    features: [
      'Automated source-to-EC2 delivery via CodeBuild and CodeDeploy.',
      'Structured AppSpec deployment manifest with ordered lifecycle hooks.',
      'Shell-scripted installation, service restart, and health validation.',
      'IAM-governed CodeDeploy service role and EC2 instance profile setup.',
    ],
    images: [
      {
        src: '/images/projects/aws-cicd-codedeploy/cover.webp',
        alt: 'AWS CI/CD Pipeline with CodeDeploy cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — GitHub, CodeBuild, CodeDeploy, and EC2 AppSpec flow.',
      },
      {
        src: '/images/projects/aws-cicd-codedeploy/architecture.webp',
        alt: 'AWS CI/CD Pipeline with CodeDeploy architecture diagram',
        label: 'Architecture Diagram',
        caption: 'GitHub -> CodeBuild -> CodeDeploy (AppSpec) -> EC2 Lifecycle Hooks.',
      },
      {
        src: '/images/projects/aws-cicd-codedeploy/gallery/runtime.webp',
        alt: 'AWS CI/CD Pipeline with CodeDeploy runtime layers',
        label: 'Runtime Layers',
        caption: 'Source control, build stage, AppSpec orchestration, and EC2 shell execution.',
      },
    ],
    architectureSvg: '/projects/aws-codedeploy-pipeline-2.svg',
    workflowImage: {
      src: '/images/projects/aws-cicd-codedeploy/pipeline.webp',
      alt: 'AWS CI/CD Pipeline with CodeDeploy execution flow',
      label: 'Deployment Pipeline',
      caption: 'Source push -> CodeBuild artifact -> CodeDeploy AppSpec hooks -> EC2 shell validation.',
    },
    highlights: [
      'Automated EC2 application rollouts with AWS CodeBuild, CodeDeploy, and AppSpec lifecycle hooks.',
      'Authored deployment shell scripts backed by IAM service roles and EC2 instance profiles.',
    ],
    isPlaceholderVisuals: true,
  },
  {
    id: 'aws-file-conversion-system',
    shortLabel: 'File Conversion',
    title: 'AWS File Management & Conversion System',
    category: 'Cloud & DevOps',
    roleContext: 'Event-Driven Document Pipeline',
    stack: ['AWS Lambda', 'S3', 'SQS', 'Python', 'IAM', 'CloudWatch'],
    techStack: [
      { name: 'AWS Lambda', icon: 'lambda' },
      { name: 'Amazon S3', icon: 's3' },
      { name: 'Amazon SQS', icon: 'sqs' },
      { name: 'Python', icon: 'python' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
    ],
    summary:
      'Developed an event-driven serverless file processing workflow that uses S3 events, SQS queues and Lambda functions to process and convert uploaded documents.',
    overview:
      'A decoupled document ingestion and format-conversion workflow built entirely on serverless AWS services. S3 upload events enqueue job messages in Amazon SQS, triggering Python AWS Lambda workers to fetch, convert, and write processed documents back to output S3 storage under IAM controls and CloudWatch monitoring.',
    problem:
      'Synchronous document conversion during user uploads causes request timeouts, drops files under burst upload loads, and forces compute servers to sit idle between batches.',
    objectives: [
      'Trigger processing automatically whenever new documents land in Amazon S3.',
      'Buffer and decouple conversion jobs via Amazon SQS to handle upload spikes reliably.',
      'Convert and store processed files cleanly in Python AWS Lambda workers.',
      'Protect bucket/queue operations with IAM policies and observe job status via CloudWatch.',
    ],
    solution: [
      'Configured S3 object-creation event notifications to enqueue document metadata into Amazon SQS.',
      'Built Python AWS Lambda consumers to read SQS messages, transform/convert document formats, and write outputs to S3.',
      'Scoped S3, SQS, and CloudWatch access through least-privilege IAM execution policies.',
    ],
    architecture: [
      {
        layer: '01 / Document Ingestion',
        component: 'Amazon S3 Upload Bucket',
        detail: 'Accepts uploaded source documents and emits object-created event notifications.',
      },
      {
        layer: '02 / Queue Buffering',
        component: 'Amazon SQS',
        detail: 'Decouples uploads from conversion compute and buffers concurrent jobs cleanly.',
      },
      {
        layer: '03 / Conversion Worker',
        component: 'AWS Lambda (Python)',
        detail: 'Polls SQS batches, converts document formats, and writes converted files to S3.',
      },
      {
        layer: '04 / Security & Logging',
        component: 'IAM Policies + CloudWatch',
        detail: 'Enforces least-privilege bucket/queue permissions and captures worker logs.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'S3 Document Upload',
        detail: 'Source document arrives in the S3 intake bucket and emits an upload event.',
      },
      {
        step: '02',
        title: 'SQS Job Queuing',
        detail: 'Event payload is buffered in an Amazon SQS queue for reliable asynchronous delivery.',
      },
      {
        step: '03',
        title: 'Lambda File Conversion',
        detail: 'Python Lambda worker reads the SQS message, processes/converts the document, and saves output to S3.',
      },
      {
        step: '04',
        title: 'CloudWatch Audit',
        detail: 'Conversion outcomes, durations, and error traces are emitted to CloudWatch Logs.',
      },
    ],
    features: [
      'Event-driven S3 -> SQS -> Lambda conversion workflow.',
      'Decoupled queue buffering preventing dropped uploads during spikes.',
      'Automated Python document processing and S3 output management.',
      'Least-privilege IAM roles and CloudWatch execution logging.',
    ],
    images: [
      {
        src: '/images/projects/aws-file-conversion/cover.webp',
        alt: 'AWS File Management & Conversion System cover plate',
        label: 'System Overview',
        caption: 'Architecture placeholder plate — S3, SQS, and Python Lambda file conversion flow.',
      },
      {
        src: '/images/projects/aws-file-conversion/architecture.webp',
        alt: 'AWS File Management & Conversion System architecture diagram',
        label: 'Architecture Diagram',
        caption: 'S3 Upload Event -> SQS Queue -> Python Lambda Converter -> Processed S3 & CloudWatch.',
      },
      {
        src: '/images/projects/aws-file-conversion/gallery/runtime.webp',
        alt: 'AWS File Management & Conversion System runtime layers',
        label: 'Runtime Layers',
        caption: 'Storage ingestion, SQS decoupling, serverless Python worker, and IAM/CloudWatch.',
      },
    ],
    architectureSvg: '/projects/aws-file-conversion-system-2.svg',
    workflowImage: {
      src: '/images/projects/aws-file-conversion/workflow.webp',
      alt: 'AWS File Management & Conversion System workflow diagram',
      label: 'Workflow Sequence',
      caption: 'S3 Upload Event -> SQS Buffering -> Python Lambda Conversion -> Output S3 & CloudWatch Logs.',
    },
    highlights: [
      'Built an S3 -> SQS -> Python Lambda serverless pipeline for automated document conversion.',
      'Secured bucket and queue operations with IAM policies and monitored jobs via CloudWatch.',
    ],
    isPlaceholderVisuals: true,
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Cloud Platforms',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'EC2', icon: 'ec2' },
      { name: 'S3 & RDS', icon: 's3' },
      { name: 'Lambda', icon: 'lambda' },
      { name: 'SQS & SNS', icon: 'sqs' },
      { name: 'API Gateway', icon: 'apigateway' },
      { name: 'Glue & Athena', icon: 'glue' },
      { name: 'Oracle OCI', icon: 'oci' },
      { name: 'Google Cloud', icon: 'gcp' },
    ],
  },
  {
    title: 'CI/CD & Infrastructure as Code',
    items: [
      { name: 'Terraform', icon: 'terraform' },
      { name: 'CloudFormation', icon: 'cloudformation' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'GitHub Actions', icon: 'github-actions' },
      { name: 'CodePipeline', icon: 'codepipeline' },
      { name: 'CodeBuild', icon: 'codebuild' },
      { name: 'CodeDeploy', icon: 'codedeploy' },
      { name: 'Cloud Build', icon: 'cloudbuild' },
      { name: 'Artifact Registry', icon: 'artifact-registry' },
    ],
  },
  {
    title: 'Containers, Linux & Networking',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Amazon ECS', icon: 'ecs' },
      { name: 'Linux', icon: 'linux' },
      { name: 'NGINX', icon: 'nginx' },
      { name: 'VPC & Subnets', icon: 'vpc' },
      { name: 'Load Balancers', icon: 'alb' },
      { name: 'Security Groups', icon: 'security-group' },
      { name: 'IAM Policies', icon: 'iam' },
      { name: 'Route 53 DNS', icon: 'route53' },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'REST APIs', icon: 'rest' },
      { name: 'Microservices', icon: 'microservices' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'JWT Auth', icon: 'jwt' },
      { name: 'RBAC', icon: 'rbac' },
      { name: 'Python', icon: 'python' },
      { name: 'Bash', icon: 'bash' },
    ],
  },
  {
    title: 'Frontend & Databases',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'HTML5 & CSS3', icon: 'htmlcss' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Mongo & Dynamo', icon: 'nosql' },
    ],
  },
  {
    title: 'Monitoring, Analytics & Tools',
    items: [
      { name: 'CloudWatch', icon: 'cloudwatch' },
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Grafana', icon: 'grafana' },
      { name: 'QuickSight', icon: 'quicksight' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'IntelliJ IDEA', icon: 'intellij' },
    ],
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    vendorKey: 'AWS',
    badge: 'AWS SAA',
    level: 'Associate',
    focus: ['Multi-Tier VPC', 'EC2 & Auto Scaling', 'IAM & S3', 'Route 53 & ALB'],
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    vendorKey: 'AWS',
    badge: 'AWS CCP',
    level: 'Foundational',
    focus: ['AWS Core Services', 'Cloud Security', 'Billing & Governance'],
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Multicloud Architect – Professional',
    issuer: 'Oracle',
    vendorKey: 'Oracle',
    badge: 'OCI Pro',
    level: 'Professional',
    focus: ['Multicloud Topology', 'OCI + AWS Interconnect', 'Enterprise Networking'],
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Architect – Associate',
    issuer: 'Oracle',
    vendorKey: 'Oracle',
    badge: 'OCI Assoc',
    level: 'Associate',
    focus: ['OCI Compute & VCN', 'Identity & Access', 'High Availability'],
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations – Associate',
    issuer: 'Oracle',
    vendorKey: 'Oracle',
    badge: 'OCI AI',
    level: 'Associate',
    focus: ['AI & ML Concepts', 'Generative AI', 'OCI AI Services'],
  },
  {
    name: 'Java Full Stack Development',
    issuer: 'EduBridge',
    vendorKey: 'EduBridge',
    badge: 'Full Stack',
    level: 'Program',
    focus: ['Java & Spring Boot', 'REST APIs & SQL', 'React & Web UI'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Swayamsiddhi Mitra Sangh’s Management and Research College, Mumbai',
    year: '2026',
    score: 'CGPA: 7.64',
    scorePct: 76.4,
    stage: 'Postgraduate',
  },
  {
    degree: 'B.Sc. Information Technology',
    institution: 'Ramniranjan Jhunjhunwala College, Mumbai',
    year: '2024',
    score: 'CGPA: 8.06',
    scorePct: 80.6,
    stage: 'Undergraduate',
  },
  {
    degree: 'Senior Secondary (XII), Computer Science',
    institution: 'Saket College of Arts, Science & Commerce, Kalyan',
    year: '2021',
    score: '85.33%',
    scorePct: 85.33,
    stage: 'Higher Secondary',
  },
  {
    degree: 'Secondary (X)',
    institution: 'Lok Kalyan Public School, Kalyan',
    year: '2019',
    score: '69.60%',
    scorePct: 69.6,
    stage: 'Secondary',
  },
]
