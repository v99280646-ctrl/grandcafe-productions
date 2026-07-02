import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Target,
  Eye,
  Zap,
  Shield,
  Users,
  TrendingUp,
  CheckCircle2,
  Building2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Grandcafe Productions',
  description:
    'Learn about Grandcafe Productions, our mission, vision, values, and how we help businesses with custom technology platforms, automation, and digital marketing.',
  alternates: { canonical: 'https://grandcafeproductions.com/about' },
  keywords: [
    'about Grandcafe Productions',
    'business technology partner',
    'custom software development',
    'CRM and automation',
    'digital transformation',
  ],
  openGraph: {
    title: 'About Grandcafe Productions',
    description:
      'Learn about the company behind the technology platforms, automation tools, and digital marketing solutions.',
    url: 'https://grandcafeproductions.com/about',
    siteName: 'Grandcafe Productions',
    type: 'article',
    images: [
      {
        url: '/CHATB-ABOUT.png',
        width: 1600,
        height: 900,
        alt: 'Grandcafe Productions About',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Grandcafe Productions',
    description:
      'Learn about the company behind the technology platforms, automation tools, and digital marketing solutions.',
    images: ['/CHATB-ABOUT.png'],
  },
};

const values = [
  {
    icon: Zap,
    title: 'Innovation First',
    desc: 'We constantly explore new technologies and approaches to deliver solutions that keep your business ahead.',
  },
  {
    icon: Building2,
    title: 'Business-Centric',
    desc: 'Every decision is grounded in real business needs, not technology for technology\'s sake.',
  },
  {
    icon: Shield,
    title: 'Reliability',
    desc: 'Dependable systems, consistent delivery, and transparent communication in every engagement.',
  },
  {
    icon: Users,
    title: 'Partnership',
    desc: 'We work alongside you as long-term partners, not just project vendors.',
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven',
    desc: 'We measure success by the impact our solutions create for your business.',
  },
  {
    icon: Target,
    title: 'Precision',
    desc: 'Attention to detail in design, development, and deployment - nothing ships unless it\'s right.',
  },
];

const capabilities = [
  'Business Platform Development',
  'CRM & Sales Management',
  'WhatsApp Business API',
  'Multi-channel Communication',
  'Workflow & Process Automation',
  'Digital Marketing Campaigns',
  'Cloud-Based Deployments',
  'Custom Enterprise Applications',
  'API Integrations',
  'Data Analytics & Reporting',
  'Chatbot Development',
  'Performance Marketing',
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0">
          <Image
            src="/CHATB-ABOUT.png"
            alt="Team working in a modern office"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-[#0a0a0a]/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/86 to-[#0a0a0a]/45" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#dc0000]/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">About Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              We Build Technology
              <br />
              <span className="text-gradient-red">That Works for You</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed max-w-2xl">
              Grandcafe Productions specializes in modern business platforms combining technology, automation, and digital marketing into one powerful ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Empowering Businesses with <span className="text-gradient-red">Intelligent Solutions</span>
              </h2>
              <div className="space-y-5 text-white/60 leading-relaxed">
                <p>
                  Grandcafe Productions was founded with a singular purpose: to bridge the gap between business potential and technological capability. We believe every business, regardless of size, deserves access to enterprise-grade technology that truly works.
                </p>
                <p>
                  Our team of specialists brings deep expertise across software development, business process engineering, and digital marketing. We don't just build software - we design intelligent systems that understand your business and evolve with it.
                </p>
                <p>
                  From a startup looking to establish its digital foundation to an enterprise seeking to automate complex workflows, Grandcafe Productions delivers solutions that create real, measurable value from day one.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  'Custom-built platforms',
                  'Scalable architecture',
                  'Dedicated support',
                  'Agile delivery',
                  'Proven methodology',
                  'Transparent process',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle2 size={14} className="text-[#dc0000] flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#dc0000]/10 to-transparent rounded-3xl blur-xl" />
              <div className="relative border border-white/5 rounded-3xl p-8 bg-[#111]/60 backdrop-blur">
                <div className="flex justify-center mb-8">
                  <div className="relative w-32 h-32">
                    <Image src="/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png" alt="Grandcafe Productions" fill className="object-contain" />
                  </div>
                </div>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white">Grandcafe Productions</h3>
                  <p className="text-[#dc0000] text-sm font-semibold tracking-wider uppercase mt-1">Technology Solutions Partner</p>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
                  {[
                    { v: '10+', l: 'Industries' },
                    { v: '6+', l: 'Solutions' },
                    { v: '100%', l: 'Custom' },
                  ].map((stat) => (
                    <div key={stat.l} className="text-center">
                      <div className="text-2xl font-bold text-[#dc0000]">{stat.v}</div>
                      <div className="text-white/40 text-xs mt-1">{stat.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#dc0000]/5 rounded-2xl group-hover:bg-[#dc0000]/8 transition-colors" />
              <div className="relative border border-[#dc0000]/20 rounded-2xl p-10">
                <div className="w-12 h-12 rounded-xl bg-[#dc0000]/15 flex items-center justify-center mb-6">
                  <Target size={24} className="text-[#dc0000]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
                <p className="text-white/60 text-lg leading-relaxed">
                  To empower businesses with innovative technology solutions that simplify operations, strengthen customer relationships, and drive sustainable growth.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-white/2 rounded-2xl group-hover:bg-white/3 transition-colors" />
              <div className="relative border border-white/8 rounded-2xl p-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  <Eye size={24} className="text-white/70" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
                <p className="text-white/60 text-lg leading-relaxed">
                  To become a trusted global technology partner, delivering intelligent platforms that transform the way businesses operate and communicate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Core Values</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Principles That <span className="text-gradient-red">Guide Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <div key={i} className="group p-6 rounded-xl bg-[#111]/60 border border-white/5 hover:border-[#dc0000]/20 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#dc0000]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc0000]/20 transition-colors">
                      <Icon size={18} className="text-[#dc0000]" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">{val.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                What We <span className="text-gradient-red">Specialize In</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Our expertise spans the full spectrum of business technology - from custom platform development to data-driven marketing and everything in between.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold rounded-lg transition-all group"
              >
                Explore Our Services
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              {capabilities.map((cap) => (
                <span
                  key={cap}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/3 text-white/70 text-sm hover:border-[#dc0000]/30 hover:text-white hover:bg-[#dc0000]/5 transition-all cursor-default"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 overflow-hidden bg-[#0d0d0d]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#dc0000]/10 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Work <span className="text-gradient-red">Together?</span>
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Let's discuss your project and discover how Grandcafe Productions can help your business reach its full potential.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-red-900/40 group"
          >
            Get in Touch
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
