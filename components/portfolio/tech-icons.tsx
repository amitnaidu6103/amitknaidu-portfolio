import type { SVGProps } from 'react'
import {
  ActivityIcon,
  BarChart3Icon,
  BoxesIcon,
  CpuIcon,
  DatabaseIcon,
  FileCode2Icon,
  GlobeIcon,
  HammerIcon,
  HardDriveIcon,
  KeyRoundIcon,
  LayersIcon,
  NetworkIcon,
  PackageIcon,
  RocketIcon,
  ServerIcon,
  ShieldCheckIcon,
  SplitIcon,
  TerminalIcon,
  WebhookIcon,
  WorkflowIcon,
  ZapIcon,
} from 'lucide-react'

export type TechIconKey =
  | 'aws'
  | 'ec2'
  | 's3'
  | 'cloudfront'
  | 'lambda'
  | 'eventbridge'
  | 'sqs'
  | 'apigateway'
  | 'glue'
  | 'oci'
  | 'gcp'
  | 'terraform'
  | 'cloudformation'
  | 'appspec'
  | 'jenkins'
  | 'github-actions'
  | 'codepipeline'
  | 'codebuild'
  | 'codedeploy'
  | 'cloudbuild'
  | 'artifact-registry'
  | 'docker'
  | 'kubernetes'
  | 'ecs'
  | 'fargate'
  | 'ecr'
  | 'linux'
  | 'ubuntu'
  | 'apache'
  | 'nginx'
  | 'vpc'
  | 'alb'
  | 'security-group'
  | 'iam'
  | 'route53'
  | 'java'
  | 'spring'
  | 'rest'
  | 'microservices'
  | 'nodejs'
  | 'jwt'
  | 'rbac'
  | 'python'
  | 'php'
  | 'wordpress'
  | 'bash'
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'htmlcss'
  | 'postgresql'
  | 'mysql'
  | 'nosql'
  | 'cloudwatch'
  | 'prometheus'
  | 'grafana'
  | 'quicksight'
  | 'git'
  | 'github'
  | 'postman'
  | 'vscode'
  | 'intellij'
  | 'cpu'
  | 'linkedin'

type SvgIconProps = SVGProps<SVGSVGElement>

const AwsMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M5 13.5c2.2 2.4 9.8 3.2 14-0.5' />
    <path d='M16.5 11.8l2.8.8-.8 2.8' />
    <path d='M6 9.5l1.6-4.5 1.6 4.5M6.5 8.2h2.2' />
    <path d='M10.8 5l1.1 4.5L13 5l1.1 4.5L15.2 5' />
    <path d='M18.6 5.4c-.9-.6-2.2-.3-2.2.7 0 1.4 2.4.9 2.4 2.3 0 1-1.3 1.3-2.4.7' />
  </svg>
)

const OciMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' {...props}>
    <rect x='3' y='7.5' width='18' height='9' rx='4.5' />
  </svg>
)

const GcpMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M7.5 17.5h9a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 6.8 8.2 4.2 4.2 0 0 0 7.5 17.5z' />
    <circle cx='12' cy='12.5' r='2' />
  </svg>
)

const TerraformMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='currentColor' {...props}>
    <path d='M3 4.2l5.2 3v5.8L3 10V4.2zm6.2 3.5l5.2 3v5.8l-5.2-3V7.7zm6.2 0l5.2-3v5.8l-5.2 3V7.7zm-6.2 7.2l5.2 3V23l-5.2-3v-5.1z' />
  </svg>
)

const JenkinsMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='12' cy='8.5' r='4.5' />
    <path d='M6 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5' />
    <path d='M9.5 14.8L12 17l2.5-2.2' />
  </svg>
)

const DockerMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.65' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <rect x='6' y='9' width='2.6' height='2.4' />
    <rect x='9.4' y='9' width='2.6' height='2.4' />
    <rect x='12.8' y='9' width='2.6' height='2.4' />
    <rect x='9.4' y='5.8' width='2.6' height='2.4' />
    <rect x='12.8' y='5.8' width='2.6' height='2.4' />
    <path d='M3 13c0 4.2 3.4 6.5 8.5 6.5 4.8 0 8.1-2.5 9.2-6.2.9 0 1.6-.4 2-1.1-.7-.5-1.6-.6-2.4-.3-.2-.8-.7-1.5-1.5-2-.4.8-.4 1.8.1 2.5H3z' />
  </svg>
)

const KubernetesMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.65' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <polygon points='12 2.5 19.6 6.2 21.5 14.3 16.3 20.8 7.7 20.8 2.5 14.3 4.4 6.2' />
    <circle cx='12' cy='12' r='4.2' />
    <circle cx='12' cy='12' r='1.3' fill='currentColor' />
    <path d='M12 4.8v3M12 16.2v3M5.4 9.5l2.7 1.4M15.9 13.1l2.7 1.4M6.8 17.5l2.1-2.2M15.1 8.7l2.1-2.2' />
  </svg>
)

const NginxMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.85' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <polygon points='12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25' />
    <path d='M9 15.5v-7l6 7v-7' />
  </svg>
)

const JavaMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M6 12h9v4.5a4.5 4.5 0 0 1-9 0V12z' />
    <path d='M15 13h1.8a2 2 0 0 1 0 4H15' />
    <path d='M5 20.5h11' />
    <path d='M9 8.5c0-1.5 1.8-1.8 1.5-3.5M12.5 8.5c0-1.5 1.8-1.8 1.5-3.5' />
  </svg>
)

const SpringMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <polygon points='12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25' />
    <path d='M15.8 8.2c-4.5 0-7.6 3.1-7.6 7.6 4.5 0 7.6-3.1 7.6-7.6z' />
    <path d='M8.2 15.8L13 11' />
  </svg>
)

const NodeMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <polygon points='12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25' />
    <path d='M9.5 14.5v-5l5 5v-5' />
  </svg>
)

const PythonMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M12 3c-3 0-3.5 1.3-3.5 2.8V8h4.5v1H7.2C5.2 9 4 10.4 4 12.5S5.2 16 7.2 16H9v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.3 0 2.5-1.1 2.5-2.5V5.8C18.5 4.3 17 3 12 3z' />
    <path d='M12 21c3 0 3.5-1.3 3.5-2.8V16H11v-1h5.8c2 0 3.2-1.4 3.2-3.5S18.8 8 16.8 8H15v2.2c0 1.6-1.2 2.8-3 2.8H8c-1.3 0-2.5 1.1-2.5 2.5v2.7C5.5 19.7 7 21 12 21z' />
    <circle cx='10.3' cy='5.6' r='0.7' fill='currentColor' />
    <circle cx='13.7' cy='18.4' r='0.7' fill='currentColor' />
  </svg>
)

const ReactMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' {...props}>
    <circle cx='12' cy='12' r='1.8' fill='currentColor' />
    <ellipse cx='12' cy='12' rx='9.5' ry='3.8' />
    <ellipse cx='12' cy='12' rx='9.5' ry='3.8' transform='rotate(60 12 12)' />
    <ellipse cx='12' cy='12' rx='9.5' ry='3.8' transform='rotate(120 12 12)' />
  </svg>
)

const NextjsMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='12' cy='12' r='9' />
    <path d='M9 15.5v-7l7.8 9.8' />
    <path d='M15 8.5v4.5' />
  </svg>
)

const TypeScriptMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <rect x='3.5' y='3.5' width='17' height='17' rx='2.5' />
    <path d='M7.5 11.5h4.5M9.75 11.5v5.5' />
    <path d='M16.8 12.2c-.8-.6-2.3-.5-2.3.7 0 1.4 2.5.9 2.5 2.4 0 1-1.5 1.4-2.6.7' />
  </svg>
)

const JavaScriptMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <rect x='3.5' y='3.5' width='17' height='17' rx='2.5' />
    <path d='M11 11.5v4.2c0 1.1-.8 1.6-1.8 1.3' />
    <path d='M16.8 12.2c-.8-.6-2.3-.5-2.3.7 0 1.4 2.5.9 2.5 2.4 0 1-1.5 1.4-2.6.7' />
  </svg>
)

const TailwindMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M6.5 10c1-2.8 2.8-3.5 5-2.5 1.5.7 2.2 2 3.5 2.3 1.4.3 2.5-.3 3.5-1.8-1 2.8-2.8 3.5-5 2.5-1.5-.7-2.2-2-3.5-2.3-1.4-.3-2.5.3-3.5 1.8z' />
    <path d='M4.5 16c1-2.8 2.8-3.5 5-2.5 1.5.7 2.2 2 3.5 2.3 1.4.3 2.5-.3 3.5-1.8-1 2.8-2.8 3.5-5 2.5-1.5-.7-2.2-2-3.5-2.3-1.4-.3-2.5.3-3.5 1.8z' />
  </svg>
)

const HtmlCssMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M8.5 8.5L4.5 12l4 3.5' />
    <path d='M15.5 8.5l4 3.5-4 3.5' />
    <path d='M13.2 7l-2.4 10' />
  </svg>
)

const PrometheusMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='12' cy='12' r='8.5' />
    <path d='M8 15.5h8M9.5 18h5' />
    <path d='M12 6.5c1.5 2 2.5 3.6 2.5 5.2a2.5 2.5 0 0 1-5 0c0-1.6 1-3.2 2.5-5.2z' />
  </svg>
)

const GrafanaMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='12' cy='12' r='3.5' />
    <path d='M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8' />
  </svg>
)

const GitMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='6.5' cy='6.5' r='2' />
    <circle cx='6.5' cy='17.5' r='2' />
    <circle cx='17.5' cy='9.5' r='2' />
    <path d='M6.5 8.5v7M8.5 6.5h4.2a2.8 2.8 0 0 1 2.8 2.8v.2' />
  </svg>
)

const GitHubMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21' />
    <path d='M9 18c-4.5 1.5-5-2-7-2' />
  </svg>
)

const LinkedInMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <rect x='3.5' y='3.5' width='17' height='17' rx='3' />
    <path d='M8 11v5M8 8v.01M12 16v-5M12 13a2.2 2.2 0 0 1 4.4 0v3' />
  </svg>
)

const PostmanMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <circle cx='12' cy='12' r='8.5' />
    <path d='M9.5 14.5l5.8-5.8M11.5 8.5h4v4' />
  </svg>
)

const VsCodeMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <path d='M17 3.5l4 2v13l-4 2-9-8.5 9-8.5z' />
    <path d='M3.5 8.5l4.5 3.5-4.5 3.5' />
  </svg>
)

const IntelliJMark = (props: SvgIconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' {...props}>
    <rect x='3.5' y='3.5' width='17' height='17' rx='2.5' />
    <path d='M8.5 8.5v6M7.5 8.5h2M7.5 14.5h2' />
    <path d='M14.5 8.5v4.5a2 2 0 0 1-2.5 1.8' />
    <path d='M7.5 17.5h5' />
  </svg>
)

const ICON_MAP: Record<TechIconKey, React.ComponentType<SvgIconProps>> = {
  aws: AwsMark,
  ec2: ServerIcon,
  s3: HardDriveIcon,
  cloudfront: GlobeIcon,
  lambda: ZapIcon,
  eventbridge: WebhookIcon,
  sqs: LayersIcon,
  apigateway: WebhookIcon,
  glue: BarChart3Icon,
  oci: OciMark,
  gcp: GcpMark,
  terraform: TerraformMark,
  cloudformation: FileCode2Icon,
  appspec: FileCode2Icon,
  jenkins: JenkinsMark,
  'github-actions': GitHubMark,
  codepipeline: WorkflowIcon,
  codebuild: HammerIcon,
  codedeploy: RocketIcon,
  cloudbuild: GcpMark,
  'artifact-registry': PackageIcon,
  docker: DockerMark,
  kubernetes: KubernetesMark,
  ecs: BoxesIcon,
  fargate: CpuIcon,
  ecr: PackageIcon,
  linux: TerminalIcon,
  ubuntu: TerminalIcon,
  apache: ServerIcon,
  nginx: NginxMark,
  vpc: NetworkIcon,
  alb: SplitIcon,
  'security-group': ShieldCheckIcon,
  iam: KeyRoundIcon,
  route53: GlobeIcon,
  java: JavaMark,
  spring: SpringMark,
  rest: WebhookIcon,
  microservices: WorkflowIcon,
  nodejs: NodeMark,
  jwt: KeyRoundIcon,
  rbac: ShieldCheckIcon,
  python: PythonMark,
  php: FileCode2Icon,
  wordpress: GlobeIcon,
  bash: TerminalIcon,
  react: ReactMark,
  nextjs: NextjsMark,
  typescript: TypeScriptMark,
  javascript: JavaScriptMark,
  tailwind: TailwindMark,
  htmlcss: HtmlCssMark,
  postgresql: DatabaseIcon,
  mysql: DatabaseIcon,
  nosql: LayersIcon,
  cloudwatch: ActivityIcon,
  prometheus: PrometheusMark,
  grafana: GrafanaMark,
  quicksight: BarChart3Icon,
  git: GitMark,
  github: GitHubMark,
  postman: PostmanMark,
  vscode: VsCodeMark,
  intellij: IntelliJMark,
  cpu: CpuIcon,
  linkedin: LinkedInMark,
}

export function TechIcon({ name, className }: { name: TechIconKey; className?: string }) {
  const Icon = ICON_MAP[name]
  return <Icon aria-hidden className={className} />
}
