import {
  Bot,
  Brain,
  Sparkles,
  LineChart,
  Radar,
  MessageSquare,
  Shield,
  Cpu,
  Workflow,
  Gauge,
  Zap,
  Globe,
  Boxes,
  Megaphone,
  PieChart,
  Wallet,
  Headset,
  Rocket,
  Cloud,
  Lock,
  Github,
  Linkedin,
} from 'lucide-react'

export const navLinks = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const heroStats = [
  { label: 'Automation Coverage', value: '93%' },
  { label: 'Faster Decisions', value: '4.8x' },
  { label: 'Active Integrations', value: '120+' },
]

export const capabilities = [
  {
    title: 'AI automation',
    description: 'Orchestrate workflows with autonomous agents that adapt in real time.',
    icon: Bot,
  },
  {
    title: 'Predictive analytics',
    description: 'Forecast trends with multi-signal models trained on your business data.',
    icon: LineChart,
  },
  {
    title: 'Smart recommendations',
    description: 'Deliver next-best actions across every touchpoint instantly.',
    icon: Sparkles,
  },
  {
    title: 'AI-powered insights',
    description: 'Surface explainable insights with confidence scoring and provenance.',
    icon: Radar,
  },
  {
    title: 'Natural language processing',
    description: 'Query, summarize, and automate work using human language.',
    icon: MessageSquare,
  },
  {
    title: 'Enterprise-grade security',
    description: 'Private deployments, audit logs, and encrypted data pipelines.',
    icon: Shield,
  },
]

export const features = [
  {
    title: 'Neural orchestration layer',
    description: 'Compose multi-agent pipelines with transparent control and rollback.',
    icon: Workflow,
  },
  {
    title: 'Real-time decision engine',
    description: 'Streaming inference that reacts in milliseconds to new signals.',
    icon: Gauge,
  },
  {
    title: 'Adaptive model routing',
    description: 'Automatically choose the best model for every task and cost target.',
    icon: Cpu,
  },
  {
    title: 'Global data fabric',
    description: 'Connect warehouses, apps, and APIs with zero-copy connectors.',
    icon: Globe,
  },
  {
    title: 'Composable AI blocks',
    description: 'Reusable prompt templates, tools, and playbooks for every team.',
    icon: Boxes,
  },
  {
    title: 'Turbo inference stack',
    description: 'GPU-accelerated pipelines for enterprise-scale throughput.',
    icon: Zap,
  },
]

export const steps = [
  {
    title: 'Connect your data',
    description: 'Link CRMs, warehouses, and product telemetry with prebuilt connectors.',
    icon: Cloud,
  },
  {
    title: 'Train the AI model',
    description: 'Fine-tune models securely with guardrails, evaluation, and A/B testing.',
    icon: Brain,
  },
  {
    title: 'Generate insights instantly',
    description: 'Trigger insights, automations, and alerts as soon as new signals arrive.',
    icon: Sparkles,
  },
]

export const demoCards = [
  {
    title: 'AI Command Center',
    description: 'Unified workspace with live agents, alerts, and confidence scoring.',
    image: '/demo-dashboard.png',
    alt: 'AI dashboard screenshot placeholder',
  },
  {
    title: 'Predictive Analytics Suite',
    description: 'Dynamic dashboards with trend forecasts, cohort insights, and KPIs.',
    image: '/demo-analytics.png',
    alt: 'Analytics chart placeholder',
  },
  {
    title: 'Workflow Builder',
    description: 'Drag-and-drop pipeline canvas with real-time simulation.',
    image: '',
    alt: 'AI workflow visualization placeholder',
  },
]

export const useCases = [
  {
    title: 'Marketing automation',
    description: 'Personalize campaigns with AI-generated content and timing.',
    icon: Megaphone,
  },
  {
    title: 'Data analytics',
    description: 'Surface key drivers and anomalies across massive datasets.',
    icon: PieChart,
  },
  {
    title: 'Finance forecasting',
    description: 'Predict revenue, churn, and risk with probabilistic models.',
    icon: Wallet,
  },
  {
    title: 'Customer support automation',
    description: 'Resolve tickets faster with AI copilots and intent routing.',
    icon: Headset,
  },
  {
    title: 'Productivity optimization',
    description: 'Automate repetitive work and deliver smart task prioritization.',
    icon: Rocket,
  },
]

export const pricingPlans = [
  {
    name: 'Starter',
    price: '$49',
    description: 'For pilots and early teams launching AI workflows.',
    features: [
      '5 AI workflows',
      '10,000 monthly predictions',
      'Community integrations',
      'Basic monitoring',
    ],
    cta: 'Launch Starter',
  },
  {
    name: 'Pro',
    price: '$149',
    description: 'For scaling teams shipping AI across products.',
    features: [
      'Unlimited workflows',
      '200,000 monthly predictions',
      'Advanced model routing',
      'Priority support',
      'Private model vault',
    ],
    cta: 'Go Pro',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For mission-critical AI with dedicated infrastructure.',
    features: [
      'Custom deployment',
      'Unlimited predictions',
      'Dedicated ML engineer',
      'SSO + advanced compliance',
      '24/7 support',
    ],
    cta: 'Talk to Sales',
  },
]

export const testimonials = [
  {
    name: 'Elena Vargas',
    company: 'Orion Fintech',
    quote:
      'We cut forecasting cycles from days to minutes. The AI copilots feel like an extension of our team.',
  },
  {
    name: 'Marcus Lee',
    company: 'Pulse Commerce',
    quote:
      'The automation layer orchestrated our entire growth stack. We shipped in weeks, not quarters.',
  },
  {
    name: 'Priya Nandakumar',
    company: 'Helix Health',
    quote:
      'Secure-by-default pipelines meant we could deploy AI without compromising compliance.',
  },
]

export const faqs = [
  {
    question: 'What does the AI platform do?',
    answer:
      'It connects your data, trains adaptive models, and delivers real-time insights and automations.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. We offer encryption at rest and in transit, audit logging, and private cloud deployments.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer:
      'Absolutely. Plans scale seamlessly, and you can move to Enterprise anytime.',
  },
]

export const socialLinks = [
  { label: 'Github', href: '#', icon: Github },
  { label: 'Website', href: '#', icon: Globe },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
]

export const footerLinks = [
  { label: 'Docs', href: '#' },
  { label: 'Security', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Contact', href: '#' },
]

export const trustBadges = ['QuantumWorks', 'NovaStack', 'SkyForge', 'Atlas AI', 'Zenith Labs']

export const highlights = [
  {
    title: 'Trust & compliance',
    description: 'SOC 2-ready controls with automated audit trails.',
    icon: Lock,
  },
  {
    title: 'Model observability',
    description: 'Drift detection, bias monitoring, and live evaluation dashboards.',
    icon: Sparkles,
  },
]
