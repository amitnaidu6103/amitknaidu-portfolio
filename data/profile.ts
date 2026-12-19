import type { TechIconKey } from '@/components/portfolio/tech-icons'

export type NetworkFocusKey =
  | 'infra'
  | 'cloud'
  | 'cicd'
  | 'containers'
  | 'monitoring'
  | 'reliability'

export interface FocusRoleSlide {
  id: string
  number: string
  roleTitle: string
  pillarTitle: string
  pillarSubtitle: string
  pillarArt: 'cloud' | 'automation' | 'software' | 'systems'
  headlineLine1: string
  headlineLine2: string
  headlineAccent: string
  summary: string
  badges: string[]
  orbitalCallouts: [string, string, string, string]
  linkedNodes: NetworkFocusKey[]
  ctaLabel: string
  ctaHref: string
}

export interface ProfileServiceItem {
  label: string
  icon: TechIconKey
}

export const FOCUS_SLIDES: FocusRoleSlide[] = [
  {
    id: 'devops-cloud',
    number: '01',
    roleTitle: 'DEVOPS & CLOUD ENGINEER',
    pillarTitle: 'CLOUD & DEVOPS',
    pillarSubtitle: 'Infra · CI/CD · Containers',
    pillarArt: 'cloud',
    headlineLine1: 'I BUILD AND',
    headlineLine2: 'AUTOMATE RELIABLE',
    headlineAccent: 'CLOUD SYSTEMS.',
    summary:
      'I design and manage AWS & OCI cloud infrastructure, automate CI/CD pipelines with Terraform, Jenkins, and GitHub Actions, and ship scalable containerized workloads with a DevOps mindset.',
    badges: ['AWS', 'DOCKER', 'KUBERNETES', 'TERRAFORM', 'JENKINS', 'GITHUB ACTIONS'],
    orbitalCallouts: ['INFRASTRUCTURE', 'AUTOMATION', 'DEPLOYMENT', 'OBSERVABILITY'],
    linkedNodes: ['infra', 'cloud', 'cicd', 'containers'],
    ctaLabel: 'Explore Projects',
    ctaHref: '#projects',
  },
  {
    id: 'software-engineer',
    number: '02',
    roleTitle: 'SOFTWARE ENGINEER',
    pillarTitle: 'SOFTWARE ENGINEERING',
    pillarSubtitle: 'Java · Python · Clean APIs',
    pillarArt: 'software',
    headlineLine1: 'I ENGINEER',
    headlineLine2: 'RESILIENT BACKEND',
    headlineAccent: 'CORE SYSTEMS.',
    summary:
      'Strong foundation in Java, Python, object-oriented architecture, and RESTful microservices—delivering industrial control logic, automated data pipelines, and maintainable, tested services.',
    badges: ['JAVA', 'PYTHON', 'SPRING BOOT', 'REST APIS', 'POSTGRESQL', 'GIT'],
    orbitalCallouts: ['ARCHITECTURE', 'ALGORITHMS', 'API DESIGN', 'TESTING'],
    linkedNodes: ['infra', 'cicd', 'reliability'],
    ctaLabel: 'Explore Projects',
    ctaHref: '#projects',
  },
  {
    id: 'system-engineer',
    number: '03',
    roleTitle: 'SYSTEM ENGINEER',
    pillarTitle: 'SYSTEM ENGINEERING',
    pillarSubtitle: 'Linux · VPC · Telemetry',
    pillarArt: 'systems',
    headlineLine1: 'I ARCHITECT',
    headlineLine2: 'SECURE LINUX &',
    headlineAccent: 'NETWORK TOPOLOGIES.',
    summary:
      'Hands-on with Linux server administration, custom VPC routing, NGINX reverse proxies, least-privilege IAM boundaries, CloudWatch & Prometheus alerting, and ESP32 IoT field hardware.',
    badges: ['LINUX', 'VPC & SUBNETS', 'NGINX', 'IAM POLICIES', 'CLOUDWATCH', 'PROMETHEUS'],
    orbitalCallouts: ['NETWORKING', 'SECURITY', 'LINUX HOST', 'MONITORING'],
    linkedNodes: ['monitoring', 'reliability', 'cloud'],
    ctaLabel: 'Explore Projects',
    ctaHref: '#projects',
  },
  {
    id: 'fullstack-engineer',
    number: '04',
    roleTitle: 'FULL-STACK ENGINEER',
    pillarTitle: 'FULL-STACK SYSTEMS',
    pillarSubtitle: 'Next.js · React · Spring',
    pillarArt: 'automation',
    headlineLine1: 'I DELIVER',
    headlineLine2: 'END-TO-END WEB',
    headlineAccent: 'PLATFORMS.',
    summary:
      'Building responsive React, Next.js, and TypeScript interfaces wired cleanly to Spring Boot and Node.js APIs, JWT & RBAC security, relational databases, and Dockerized production rollouts.',
    badges: ['NEXT.JS', 'REACT', 'TYPESCRIPT', 'SPRING BOOT', 'TAILWIND CSS', 'MYSQL'],
    orbitalCallouts: ['FRONTEND UI', 'RBAC AUTH', 'DATA MODEL', 'PRODUCTION'],
    linkedNodes: ['infra', 'containers', 'monitoring', 'reliability'],
    ctaLabel: 'Explore Projects',
    ctaHref: '#projects',
  },
]

export const PROFILE_SERVICES: ProfileServiceItem[] = [
  { label: 'AWS', icon: 'aws' },
  { label: 'EC2', icon: 'ec2' },
  { label: 'S3 & RDS', icon: 's3' },
  { label: 'Lambda', icon: 'lambda' },
  { label: 'Docker', icon: 'docker' },
  { label: 'Kubernetes', icon: 'kubernetes' },
  { label: 'Terraform', icon: 'terraform' },
  { label: 'Jenkins', icon: 'jenkins' },
  { label: 'GitHub Actions', icon: 'github-actions' },
  { label: 'CloudWatch', icon: 'cloudwatch' },
  { label: 'Spring Boot', icon: 'spring' },
  { label: 'Next.js', icon: 'nextjs' },
  { label: 'PostgreSQL', icon: 'postgresql' },
  { label: 'VPC & Subnets', icon: 'vpc' },
  { label: 'IAM Policies', icon: 'iam' },
  { label: 'Oracle OCI', icon: 'oci' },
  { label: 'Google Cloud', icon: 'gcp' },
  { label: 'Linux', icon: 'linux' },
  { label: 'NGINX', icon: 'nginx' },
  { label: 'Prometheus', icon: 'prometheus' },
  { label: 'Grafana', icon: 'grafana' },
  { label: 'Java', icon: 'java' },
]
