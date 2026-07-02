import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Layers,
  Users,
  MessageSquare,
  Globe,
  Zap,
  TrendingUp,
  CheckCircle2,
  Database,
  BarChart3,
  GitBranch,
  Bell,
  FileText,
  RefreshCw,
  Plug,
  Settings,
  MessageCircle,
  Mail,
  Smartphone,
  Headphones,
  ShoppingCart,
  Calendar,
  Bot,
  Share2,
  Megaphone,
  PieChart,
  Palette,
  Monitor,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Grandcafe Productions\' full range of technology services — Business Platform Development, CRM, WhatsApp API, Business Automation, Communication Platforms, and Digital Marketing.',
  alternates: { canonical: 'https://grandcafeproductions.com/services' },
};

const services = [
  {
    id: 'platform',
    icon: Layers,
    title: 'Business Platform Development',
    tagline: 'Custom platforms built for your unique needs',
    desc: 'We design and develop custom business platforms that go beyond off-the-shelf software. Whether you need an internal management system, a customer-facing portal, or a complete enterprise application — we build it to fit your exact workflows and goals.',
    features: [
      { icon: Monitor, label: 'Business Management Systems' },
      { icon: Users, label: 'Customer Portals' },
      { icon: Settings, label: 'Internal Management Platforms' },
      { icon: Database, label: 'Custom Enterprise Applications' },
      { icon: Globe, label: 'Cloud-Based Solutions' },
    ],
  },
  {
    id: 'crm',
    icon: Users,
    title: 'CRM Platform',
    tagline: 'Manage every customer relationship from one place',
    desc: 'Our CRM platform gives your team a centralized hub to manage leads, track sales pipelines, organize customer data, and collaborate — all while generating the insights you need to grow.',
    features: [
      { icon: Database, label: 'Lead Management' },
      { icon: Users, label: 'Customer Database' },
      { icon: BarChart3, label: 'Sales Pipeline' },
      { icon: Bell, label: 'Follow-up Tracking' },
      { icon: Share2, label: 'Team Collaboration' },
      { icon: PieChart, label: 'Reports & Analytics' },
    ],
  },
  {
    id: 'communication',
    icon: MessageSquare,
    title: 'Communication Platform',
    tagline: 'All your channels. One unified platform.',
    desc: 'Connect every communication channel your business uses into a single, intelligent platform. Respond to customers, notify teams, and manage internal communications without switching between a dozen different tools.',
    features: [
      { icon: MessageSquare, label: 'Multi-channel Messaging' },
      { icon: Mail, label: 'Email Integration' },
      { icon: Smartphone, label: 'SMS Integration' },
      { icon: Headphones, label: 'Internal Communication' },
      { icon: Bell, label: 'Customer Notifications' },
      { icon: Share2, label: 'Team Collaboration' },
    ],
  },
  {
    id: 'whatsapp',
    icon: Globe,
    title: 'WhatsApp API Solutions',
    tagline: 'Official WhatsApp Business API integration',
    desc: 'Leverage the power of the world\'s most popular messaging platform for your business. Send automated messages, run marketing campaigns, provide customer support, and manage multi-agent workflows — all through the official WhatsApp Business API.',
    features: [
      { icon: Globe, label: 'WhatsApp Business API Integration' },
      { icon: Bot, label: 'Automated Customer Support' },
      { icon: Smartphone, label: 'OTP Verification' },
      { icon: ShoppingCart, label: 'Order Updates' },
      { icon: Calendar, label: 'Appointment Reminders' },
      { icon: Megaphone, label: 'Marketing Campaigns' },
      { icon: MessageCircle, label: 'Chatbot Integration' },
      { icon: Headphones, label: 'Multi-Agent Support' },
    ],
  },
  {
    id: 'automation',
    icon: Zap,
    title: 'Business Automation',
    tagline: 'Eliminate manual work. Scale effortlessly.',
    desc: 'Business automation removes the repetitive, time-consuming tasks that slow your team down. From lead routing to document generation, our automation solutions let your people focus on what truly matters.',
    features: [
      { icon: GitBranch, label: 'Workflow Automation' },
      { icon: Share2, label: 'Lead Distribution' },
      { icon: CheckCircle2, label: 'Approval Systems' },
      { icon: Bell, label: 'Notification Automation' },
      { icon: FileText, label: 'Document Generation' },
      { icon: RefreshCw, label: 'Data Synchronization' },
      { icon: Plug, label: 'API Integrations' },
      { icon: Settings, label: 'Custom Business Processes' },
    ],
  },
  {
    id: 'marketing',
    icon: TrendingUp,
    title: 'Digital Marketing Solutions',
    tagline: 'Data-driven growth for your brand',
    desc: 'Grow your business with marketing strategies built on data, creativity, and a deep understanding of your target audience. From brand development to performance campaigns, we deliver results you can measure.',
    features: [
      { icon: Palette, label: 'Brand Development' },
      { icon: Monitor, label: 'Digital Advertising' },
      { icon: Share2, label: 'Social Media Marketing' },
      { icon: TrendingUp, label: 'Performance Marketing' },
      { icon: Megaphone, label: 'Campaign Management' },
      { icon: Bot, label: 'Marketing Automation' },
      { icon: BarChart3, label: 'Analytics & Reporting' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] rounded-full bg-[#dc0000]/8 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
            <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Our Services</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Complete Business
            <br />
            <span className="text-gradient-red">Technology Solutions</span>
          </h1>
          <p className="text-white/60 text-xl leading-relaxed max-w-3xl mx-auto">
            Six comprehensive service areas covering every dimension of your digital transformation — from custom platforms and automation to WhatsApp API and digital marketing.
          </p>

          {/* Quick nav */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/3 text-white/60 hover:border-[#dc0000]/40 hover:text-white hover:bg-[#dc0000]/8 text-sm transition-all"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE SECTIONS */}
      {services.map((service, i) => {
        const Icon = service.icon;
        const isEven = i % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 ${isEven ? 'bg-[#0a0a0a]' : 'bg-[#0d0d0d]'} scroll-mt-20`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-16 items-start ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#dc0000]/15 border border-[#dc0000]/20 flex items-center justify-center">
                      <Icon size={22} className="text-[#dc0000]" />
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#dc0000]/30 to-transparent" />
                  </div>
                  <p className="text-[#dc0000] text-sm font-semibold uppercase tracking-wider mb-3">
                    {service.tagline}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">{service.title}</h2>
                  <p className="text-white/60 text-lg leading-relaxed mb-8">{service.desc}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold rounded-lg transition-all group hover:shadow-lg hover:shadow-red-900/30"
                  >
                    Get Started
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Features */}
                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="border border-white/5 rounded-2xl bg-[#111]/40 p-8">
                    <h3 className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-6">
                      What&apos;s Included
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feat) => {
                        const FIcon = feat.icon;
                        return (
                          <div
                            key={feat.label}
                            className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-white/5 hover:border-[#dc0000]/20 hover:bg-[#dc0000]/5 transition-all group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#dc0000]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc0000]/20 transition-colors">
                              <FIcon size={14} className="text-[#dc0000]" />
                            </div>
                            <span className="text-white/70 group-hover:text-white text-sm font-medium transition-colors">
                              {feat.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="relative py-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#dc0000]/12 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-15" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Not Sure Which Service
            <br />
            <span className="text-gradient-red">You Need?</span>
          </h2>
          <p className="text-white/60 text-xl mb-10">
            Let's talk. We'll analyze your business needs and recommend the right solution — no pressure, no jargon.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold text-lg rounded-xl transition-all hover:shadow-2xl hover:shadow-red-900/50 group"
          >
            Talk to Our Team
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
