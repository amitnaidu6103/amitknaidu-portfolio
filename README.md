# Amitkumar Naidu — Portfolio

<p align="center">
  <strong>Cloud & DevOps Engineer · Software Engineer · Full-Stack Developer</strong>
  <br />
  <a href="https://amitkumarnaidu.cloud">amitkumarnaidu.cloud</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/amitnaidu6103">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://linkedin.com/in/amitkumarnaidu06">LinkedIn</a>
</p>

<p align="center">
  A personal portfolio showcasing cloud infrastructure, DevOps automation, software engineering, and full-stack projects.
</p>

---

## Overview

This repository contains the source code for my personal portfolio website. It presents my engineering profile, professional experience, selected projects, technical skills, credentials, and contact information in a responsive editorial-style interface.

**Live website:** [https://amitkumarnaidu.cloud](https://amitkumarnaidu.cloud)

The portfolio is built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, and **Motion**. It is hosted on **Vercel**.

## Portfolio Sections

- **Profile** — Introduction, engineering focus areas, and professional summary.
- **Experience** — Internship and professional experience, responsibilities, and contributions.
- **Projects & Systems** — Project archive with category filters, detailed case studies, architecture information, technology stacks, and visual galleries.
- **Credentials** — Professional certifications and education.
- **Contact** — Professional contact and social links.

## Featured Engineering Areas

| Area | Focus |
| --- | --- |
| Cloud & Infrastructure | AWS, Oracle Cloud Infrastructure (OCI), Google Cloud Platform (GCP), VPC, IAM, EC2, S3 |
| DevOps & Automation | CI/CD, GitHub Actions, Jenkins, Terraform, Infrastructure as Code |
| Containers | Docker, Kubernetes, Amazon ECS and Fargate |
| Observability | Amazon CloudWatch, Prometheus, Grafana |
| Software Engineering | Java, Python, Spring Boot, REST APIs |
| Full Stack | Next.js, React, TypeScript, Node.js, Tailwind CSS |
| Data & Storage | PostgreSQL, MySQL, MongoDB, Amazon S3 |

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** Motion
- **Icons:** Lucide React
- **Typography:** Inter, Figtree, IBM Plex Mono via `next/font`
- **Package manager:** npm
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js compatible with the project's Next.js version
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/amitnaidu6103/amitknaidu-portfolio.git
cd amitknaidu-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The Next.js development server supports hot reloading as you edit the source files.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server after building |
| `npm run lint` | Run ESLint |

Run a production build before publishing changes:

```bash
npm run build
```

## Project Structure

The repository follows the Next.js App Router structure. Key directories include:

```text
.
├── app/                  # App Router pages, layouts, metadata and global styles
├── components/
│   ├── portfolio/        # Portfolio sections and interactive components
│   └── ui/               # Reusable interface components
├── data/
│   ├── portfolio.ts      # Experience, projects, credentials and contact content
│   └── profile.ts        # Profile focus areas and technical capabilities
├── lib/                  # Shared utilities and site configuration
├── public/
│   ├── images/           # Static image assets
│   └── projects/         # Project visuals and diagrams
├── next.config.ts        # Next.js configuration
└── package.json          # Scripts and dependencies
```

## Project Content & Case Studies

Project content is maintained in the portfolio data layer, primarily in `data/portfolio.ts`. This keeps project information separate from presentation components and makes it easier to maintain project cards and detailed views consistently.

Project case studies can include:

- Project overview and problem statement
- Solution and implementation highlights
- Architecture layers and workflow
- Technology stack
- Visual overview, architecture, and runtime gallery
- Source repository and live demo links, where available

Project descriptions represent the documented implementation. Refer to each case study and linked repository for project-specific details.

## Deployment

The portfolio is hosted on Vercel. The GitHub repository is connected to the Vercel project, so commits pushed to the configured production branch (`main`) trigger a new production deployment.

Typical update workflow:

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

Check the deployment status and build logs in the Vercel dashboard after pushing changes. Preview deployments can be used to review updates before they reach the live website.

## SEO & Metadata

The application uses Next.js metadata configuration and includes supporting routes for search discovery, such as:

- Page metadata and social sharing information
- `/robots.txt`
- `/sitemap.xml`

## Contributing

This is a personal portfolio repository. Suggestions and issue reports are welcome. Please open an issue to discuss a significant change before submitting a pull request.

## Contact

**Amitkumar Naidu**  
Mumbai, India

- **Portfolio:** [amitkumarnaidu.cloud](https://amitkumarnaidu.cloud)
- **GitHub:** [@amitnaidu6103](https://github.com/amitnaidu6103)
- **LinkedIn:** [linkedin.com/in/amitkumarnaidu06](https://linkedin.com/in/amitkumarnaidu06)
- **Email:** [amitkumarnaidu2@gmail.com](mailto:amitkumarnaidu2@gmail.com)

---

<p align="center">
  Built with Next.js, React, TypeScript, Tailwind CSS, and Motion.
  <br />
  © Amitkumar Naidu
</p>
