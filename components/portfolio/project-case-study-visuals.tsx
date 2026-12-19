'use client'

import { useState } from 'react'
import { ArrowRightIcon, CheckCircle2Icon } from 'lucide-react'
import { TechIcon } from '@/components/portfolio/tech-icons'
import type { TechIconKey } from '@/components/portfolio/tech-icons'
import type { ProjectItem, ProjectWorkflowStep } from '@/data/portfolio'

const TECH_CATEGORY_MAP: Record<TechIconKey, string> = {
  aws: 'Cloud & Compute',
  ec2: 'Cloud & Compute',
  lambda: 'Cloud & Compute',
  ecs: 'Cloud & Compute',
  fargate: 'Cloud & Compute',
  oci: 'Cloud & Compute',
  gcp: 'Cloud & Compute',
  ubuntu: 'Cloud & Compute',
  linux: 'Cloud & Compute',
  apache: 'Cloud & Compute',
  cpu: 'Cloud & Compute',

  s3: 'Storage & Data',
  ecr: 'Storage & Data',
  postgresql: 'Storage & Data',
  mysql: 'Storage & Data',
  nosql: 'Storage & Data',
  glue: 'Storage & Data',
  quicksight: 'Storage & Data',

  cloudfront: 'Networking & Security',
  vpc: 'Networking & Security',
  alb: 'Networking & Security',
  'security-group': 'Networking & Security',
  iam: 'Networking & Security',
  route53: 'Networking & Security',
  nginx: 'Networking & Security',
  jwt: 'Networking & Security',
  rbac: 'Networking & Security',

  docker: 'CI/CD, Containers & Messaging',
  kubernetes: 'CI/CD, Containers & Messaging',
  terraform: 'CI/CD, Containers & Messaging',
  cloudformation: 'CI/CD, Containers & Messaging',
  appspec: 'CI/CD, Containers & Messaging',
  jenkins: 'CI/CD, Containers & Messaging',
  'github-actions': 'CI/CD, Containers & Messaging',
  codepipeline: 'CI/CD, Containers & Messaging',
  codebuild: 'CI/CD, Containers & Messaging',
  codedeploy: 'CI/CD, Containers & Messaging',
  cloudbuild: 'CI/CD, Containers & Messaging',
  'artifact-registry': 'CI/CD, Containers & Messaging',
  sqs: 'CI/CD, Containers & Messaging',
  eventbridge: 'CI/CD, Containers & Messaging',
  apigateway: 'CI/CD, Containers & Messaging',
  git: 'CI/CD, Containers & Messaging',
  github: 'CI/CD, Containers & Messaging',

  java: 'Application & Runtime',
  spring: 'Application & Runtime',
  rest: 'Application & Runtime',
  microservices: 'Application & Runtime',
  nodejs: 'Application & Runtime',
  python: 'Application & Runtime',
  php: 'Application & Runtime',
  wordpress: 'Application & Runtime',
  bash: 'Application & Runtime',
  react: 'Application & Runtime',
  nextjs: 'Application & Runtime',
  typescript: 'Application & Runtime',
  javascript: 'Application & Runtime',
  tailwind: 'Application & Runtime',
  htmlcss: 'Application & Runtime',

  cloudwatch: 'Monitoring & Tools',
  prometheus: 'Monitoring & Tools',
  grafana: 'Monitoring & Tools',
  postman: 'Monitoring & Tools',
  vscode: 'Monitoring & Tools',
  intellij: 'Monitoring & Tools',
  linkedin: 'Monitoring & Tools',
}

const CATEGORY_ORDER = [
  'Cloud & Compute',
  'Networking & Security',
  'Storage & Data',
  'CI/CD, Containers & Messaging',
  'Application & Runtime',
  'Monitoring & Tools',
]

export function GroupedTechStack({ project }: { project: ProjectItem }) {
  const grouped = new Map<string, ProjectItem['techStack']>()

  for (const tech of project.techStack) {
    const groupName = TECH_CATEGORY_MAP[tech.icon] ?? 'Application & Runtime'
    const existing = grouped.get(groupName) ?? []
    existing.push(tech)
    grouped.set(groupName, existing)
  }

  const orderedGroups = CATEGORY_ORDER.filter(name => grouped.has(name)).map(name => ({
    name,
    items: grouped.get(name) ?? [],
  }))

  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {orderedGroups.map(group => (
        <div
          key={group.name}
          className='flex flex-col justify-between rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-5'
        >
          <div>
            <div className='flex items-center justify-between gap-2 border-b border-[#171412]/10 pb-3'>
              <h3 className='font-ea-mono text-[11px] font-semibold tracking-[0.16em] text-[#ff4829] uppercase'>
                {group.name}
              </h3>
              <span className='font-ea-mono text-[10.5px] text-[#77716e]'>
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            <ul className='mt-4 grid grid-cols-2 gap-2.5'>
              {group.items.map(tech => (
                <li
                  key={tech.name}
                  className='flex items-center gap-2.5 rounded-[8px] border border-[#171412]/10 bg-[#f6f4f0] px-3 py-2.5 transition-colors hover:border-[#ff4829]/50'
                >
                  <TechIcon name={tech.icon} className='h-4 w-4 shrink-0 text-[#171412]' />
                  <span className='font-ea-mono truncate text-[11px] font-medium text-[#171412]'>
                    {tech.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ProjectPipelineVisual({
  steps,
}: {
  steps: ProjectWorkflowStep[]
}) {
  const [activeStage, setActiveStage] = useState(0)
  const safeIndex = Math.min(activeStage, Math.max(0, steps.length - 1))
  const currentStep = steps[safeIndex]

  return (
    <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8'>
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='font-ea-mono text-[10.5px] font-medium tracking-[0.18em] text-[#ff4829] uppercase'>
            Step-by-Step Development &amp; Execution Flow
          </p>
          <h3 className='font-ea-display mt-1 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase sm:text-xl'>
            Implementation Sequence
          </h3>
        </div>
        <span className='font-ea-mono text-[10.5px] tracking-[0.14em] text-[#77716e] uppercase'>
          Select stage to inspect
        </span>
      </div>

      <div className='mt-5 grid gap-3 md:grid-cols-4'>
        {steps.map((step, idx) => {
          const active = idx === safeIndex
          const hasNext = idx < steps.length - 1
          return (
            <div key={`${step.step}-${step.title}`} className='relative flex items-stretch'>
              <button
                type='button'
                onClick={() => setActiveStage(idx)}
                aria-pressed={active}
                className={`group flex w-full flex-col justify-between rounded-[10px] border p-4 text-left transition-colors ${
                  active
                    ? 'border-[#171412] bg-[#171412] text-[#f6f4f0]'
                    : 'border-[#171412]/12 bg-[#efe9df]/60 text-[#171412] hover:border-[#ff4829]/60 hover:bg-[#efe9df]'
                }`}
              >
                <div className='flex items-center justify-between gap-2'>
                  <span
                    className={`font-ea-mono inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      active
                        ? 'bg-[#ff4829] text-[#f6f4f0]'
                        : 'bg-[#171412] text-[#f6f4f0]'
                    }`}
                  >
                    STEP {step.step}
                  </span>
                  <span
                    aria-hidden
                    className={`h-2 w-2 rounded-full ${
                      active ? 'bg-[#ff4829]' : 'bg-[#171412]/20 group-hover:bg-[#ff4829]'
                    }`}
                  />
                </div>

                <h4 className='mt-3 text-[14.5px] leading-snug font-semibold'>
                  {step.title}
                </h4>

                <p
                  className={`mt-1.5 line-clamp-2 text-[12.5px] leading-[1.55] font-light ${
                    active ? 'text-[#f6f4f0]/80' : 'text-[#77716e]'
                  }`}
                >
                  {step.detail}
                </p>
              </button>

              {hasNext && (
                <span
                  aria-hidden
                  className='pointer-events-none absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 rounded-full border border-[#171412]/15 bg-[#f6f4f0] p-1 text-[#ff4829] md:inline-flex'
                >
                  <ArrowRightIcon className='h-3 w-3' />
                </span>
              )}
            </div>
          )
        })}
      </div>

      {currentStep && (
        <div className='mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#171412]/12 bg-[#efe9df]/55 px-5 py-3.5'>
          <span className='font-ea-mono text-[11px] font-semibold tracking-[0.16em] text-[#ff4829] uppercase'>
            Step {currentStep.step} · {currentStep.title}
          </span>
          <p className='text-[14px] font-light text-[#171412]/90'>
            {currentStep.detail}
          </p>
        </div>
      )}
    </div>
  )
}

export function ImplementationPillars({ project }: { project: ProjectItem }) {
  const infraLayer = project.architecture[0]
  const computeLayer = project.architecture[1] ?? project.architecture[0]
  const deployLayer = project.architecture[project.architecture.length - 1]

  const hasCicd = project.stack.some(item =>
    /github actions|codebuild|codedeploy|jenkins|cloud build|ci\/cd|docker/i.test(item),
  )

  const cards = [
    {
      label: 'Infrastructure Setup',
      title: infraLayer ? infraLayer.component : 'Provisioning & Network Controls',
      detail: infraLayer
        ? infraLayer.detail
        : project.solution[0] ?? project.summary,
    },
    {
      label: hasCicd ? 'CI/CD Configuration' : 'Core Service Integration',
      title: computeLayer ? computeLayer.component : 'Automated Build & Service Logic',
      detail: computeLayer
        ? computeLayer.detail
        : project.solution[1] ?? project.summary,
    },
    {
      label: 'Deployment & Operations',
      title: deployLayer ? deployLayer.component : 'Production Delivery & Monitoring',
      detail: deployLayer
        ? deployLayer.detail
        : project.highlights[project.highlights.length - 1] ?? project.summary,
    },
  ]

  return (
    <div className='grid gap-4 md:grid-cols-3'>
      {cards.map((card, idx) => (
        <div
          key={card.label}
          className='flex flex-col justify-between rounded-[12px] border border-[#171412]/12 bg-[#efe9df]/70 p-6'
        >
          <div>
            <div className='flex items-center justify-between gap-2'>
              <span className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                {String(idx + 1).padStart(2, '0')} / {card.label}
              </span>
              <CheckCircle2Icon className='h-4 w-4 text-[#171412]/40' aria-hidden />
            </div>
            <h3 className='mt-3 text-[16px] font-semibold text-[#171412]'>
              {card.title}
            </h3>
            <p className='mt-2 text-[14px] leading-[1.65] font-light text-[#171412]/85'>
              {card.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
