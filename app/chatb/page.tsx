import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Bot,
  Building2,
  Calendar,
  CheckCircle2,
  Database,
  FileText,
  Globe,
  HardDrive,
  LayoutDashboard,
  Mail,
  MessageCircle,
  MessageSquare,
  Shield,
  Smartphone,
  Star,
  Target,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'ChatB - Business OS',
  description:
    'ChatB is the flagship Business Operating System from Grandcafe Productions, combining CRM, communication, automation, collaboration, and business management into one intelligent platform.',
  alternates: { canonical: 'https://grandcafeproductions.com/chatb' },
  keywords: [
    'ChatB',
    'Business OS',
    'business operating system',
    'CRM platform',
    'business automation',
    'team collaboration',
    'enterprise software',
  ],
  openGraph: {
    title: 'ChatB - Business OS',
    description:
      'Run your entire business from one intelligent platform with ChatB from Grandcafe Productions.',
    url: 'https://grandcafeproductions.com/chatb',
    siteName: 'Grandcafe Productions',
    type: 'website',
    images: [
      {
        url: '/image.png',
        width: 1200,
        height: 630,
        alt: 'ChatB Business OS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChatB - Business OS',
    description:
      'Run your entire business from one intelligent platform with ChatB from Grandcafe Productions.',
    images: ['/image.png'],
  },
};

const featureGroups = [
  {
    icon: Database,
    title: 'CRM & Customer Management',
    items: ['Customer database', 'Lead management', 'Sales pipeline', 'Activity tracking', 'Customer history'],
  },
  {
    icon: MessageSquare,
    title: 'Business Communication',
    items: ['WhatsApp Business API', 'Team Inbox', 'Internal Chat', 'Broadcast Messaging', 'Message Templates'],
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    items: ['Custom workflows', 'Automated notifications', 'Approval processes', 'Scheduled actions', 'Event-based automation'],
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    items: ['Shared workspaces', 'Task management', 'File sharing', 'Role-based permissions', 'Activity logs'],
  },
  {
    icon: Building2,
    title: 'Business Management',
    items: ['Projects', 'Tasks', 'Documents', 'Contacts', 'Calendar'],
  },
  {
    icon: LayoutDashboard,
    title: 'Analytics & Insights',
    items: ['Performance dashboards', 'Sales reports', 'Customer insights', 'Team productivity', 'Custom reports'],
  },
];

const benefits = [
  'All-in-one Business Operating System',
  'Modern and intuitive interface',
  'Secure cloud infrastructure',
  'Highly customizable',
  'Fast implementation',
  'Enterprise-grade security',
  'API-ready architecture',
  'Scalable for businesses of any size',
];

const industries = [
  'Retail',
  'Manufacturing',
  'Healthcare',
  'Finance',
  'Real Estate',
  'Education',
  'Marketing Agencies',
  'Service Businesses',
  'Logistics',
  'Hospitality',
];

const integrations = [
  'WhatsApp Business API',
  'Email Services',
  'SMS Providers',
  'Payment Gateways',
  'Cloud Storage',
  'Microsoft 365',
  'Google Workspace',
  'REST APIs',
  'Webhooks',
];

const security = [
  'Role-based access control',
  'End-to-end encryption',
  'Secure cloud infrastructure',
  'Data backup',
  'Audit logs',
  'Multi-user management',
];

export default function ChatBPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0">
          <Image
            src="/chatb-business-os.png"
            alt="ChatB Business OS background"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-[#0a0a0a]/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]/45" />
        <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[#dc0000]/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-white/5 blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">ChatB - Business OS</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              ChatB - The Business
              <br />
              <span className="text-gradient-red">Operating System</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed max-w-3xl">
              Run your entire business from one intelligent platform.
            </p>
            <p className="text-white/60 text-lg leading-relaxed max-w-3xl mt-6">
              ChatB is a powerful Business OS developed by Grandcafe Productions that brings communication, customer management, automation, and business operations into a single unified platform. Instead of using multiple disconnected tools, ChatB helps businesses manage everything from one secure and scalable workspace.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold text-lg rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-red-900/50 active:scale-95 group"
              >
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/15 hover:border-white/30 text-white/80 hover:text-white font-semibold text-lg rounded-xl transition-all duration-200"
              >
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">One Platform. Endless Possibilities.</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Modern businesses need more than just software, they need a platform that connects people, processes, and customers.
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                ChatB helps businesses automate daily operations, improve customer engagement, and increase team productivity through an intuitive, cloud-based Business OS.
              </p>
              <p className="text-white/60 text-lg leading-relaxed">
                Whether you're a startup, SME, or enterprise, ChatB grows with your business.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 p-4 rounded-xl bg-[#111]/60 border border-white/5">
                  <CheckCircle2 size={18} className="text-[#dc0000] flex-shrink-0" />
                  <span className="text-white/70 text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Everything Your Business Needs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything Your Business Needs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featureGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="group p-6 rounded-2xl bg-[#111]/60 border border-white/5 hover:border-[#dc0000]/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#dc0000]/10 flex items-center justify-center mb-5 group-hover:bg-[#dc0000]/20 transition-colors">
                    <Icon size={22} className="text-[#dc0000]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4">{group.title}</h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-white/60 text-sm">
                        <CheckCircle2 size={14} className="text-[#dc0000] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Why Choose ChatB?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Why Choose ChatB?
              </h2>
              <div className="space-y-4">
                {['All-in-one Business Operating System', 'Modern and intuitive interface', 'Secure cloud infrastructure', 'Highly customizable', 'Fast implementation', 'Enterprise-grade security', 'API-ready architecture', 'Scalable for businesses of any size'].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-[#111]/60 border border-white/5">
                    <Star size={16} className="text-[#dc0000]" />
                    <span className="text-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Built for Every Industry</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Built for Every Industry
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                ChatB adapts to different business models.
              </p>
              <div className="flex flex-wrap gap-3">
                {industries.map((item) => (
                  <span key={item} className="px-4 py-2 rounded-full border border-white/10 bg-white/3 text-white/70 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Integrations</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Integrations
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Connect ChatB with the tools you already use.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {integrations.map((item) => (
                <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-[#111]/60 border border-white/5">
                  <Zap size={16} className="text-[#dc0000]" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Enterprise Security</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Enterprise Security
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Your business data is protected with enterprise-grade security.
              </p>
              <div className="space-y-4">
                {security.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-[#111]/60 border border-white/5">
                    <Shield size={16} className="text-[#dc0000]" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Designed to Grow With You</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Designed to Grow With You
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Whether you're managing 5 employees or 5,000, ChatB provides the flexibility, performance, and scalability your business needs today, and tomorrow.
              </p>
              <div className="rounded-2xl border border-white/5 bg-[#111]/60 p-6">
                <h3 className="text-white font-semibold mb-3">About ChatB</h3>
                <p className="text-white/60 leading-relaxed">
                  ChatB is the flagship Business Operating System from Grandcafe Productions. It is designed to simplify business operations by combining communication, CRM, automation, collaboration, and management tools into one unified platform. Our mission is to help businesses work smarter, reduce operational complexity, and accelerate growth through intelligent technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#dc0000]/12 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to See ChatB in Action?
          </h2>
          <p className="text-white/60 text-xl mb-10">
            Get started with ChatB and run your business from one intelligent platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold text-lg rounded-xl transition-all hover:shadow-2xl hover:shadow-red-900/50 group"
            >
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/15 hover:border-white/30 text-white/80 hover:text-white font-semibold text-lg rounded-xl transition-all"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
