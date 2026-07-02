import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Zap,
  MessageSquare,
  BarChart3,
  Globe,
  Settings,
  Users,
  Shield,
  TrendingUp,
  Cpu,
  CheckCircle2,
  Building2,
  ShoppingBag,
  Heart,
  GraduationCap,
  Truck,
  Home,
  Hotel,
  Briefcase,
  Layers,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Business Technology Solutions',
  description:
    'Grandcafe Productions builds custom business platforms, CRM systems, WhatsApp API integrations, automation tools, and digital marketing solutions that help companies grow.',
  alternates: { canonical: 'https://grandcafeproductions.com' },
  keywords: [
    'Grandcafe Productions',
    'business technology solutions',
    'custom business software',
    'CRM platform',
    'WhatsApp API integration',
    'business automation',
    'digital marketing',
  ],
  openGraph: {
    title: 'Grandcafe Productions | Business Technology Solutions',
    description:
      'Custom business platforms, CRM systems, automation, WhatsApp API integrations, and digital marketing for growing companies.',
    url: 'https://grandcafeproductions.com',
    siteName: 'Grandcafe Productions',
    type: 'website',
    images: [
      {
        url: '/image.png',
        width: 1200,
        height: 630,
        alt: 'Grandcafe Productions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grandcafe Productions | Business Technology Solutions',
    description:
      'Custom business platforms, CRM systems, automation, WhatsApp API integrations, and digital marketing for growing companies.',
    images: ['/image.png'],
  },
};

const services = [
  {
    icon: Layers,
    title: 'Business Platform',
    desc: 'Custom-built management systems, customer portals, and enterprise applications tailored to your workflows.',
    href: '/services#platform',
  },
  {
    icon: Users,
    title: 'CRM Platform',
    desc: 'Centralize customers, leads, and sales pipelines. Track follow-ups, collaborate, and analyze performance.',
    href: '/services#crm',
  },
  {
    icon: MessageSquare,
    title: 'Communication Platform',
    desc: 'Unified multi-channel messaging — email, SMS, WhatsApp, and internal team collaboration in one hub.',
    href: '/services#communication',
  },
  {
    icon: Globe,
    title: 'WhatsApp API Solutions',
    desc: 'Official WhatsApp Business API — chatbots, automated support, OTP, order updates, and marketing campaigns.',
    href: '/services#whatsapp',
  },
  {
    icon: Zap,
    title: 'Business Automation',
    desc: 'Automate workflows, lead distribution, approvals, notifications, and document generation at scale.',
    href: '/services#automation',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'Data-driven brand development, digital advertising, social media, and performance marketing campaigns.',
    href: '/services#marketing',
  },
];

const stats = [
  { value: '10+', label: 'Industries Served', desc: 'From finance to hospitality' },
  { value: '6+', label: 'Core Solutions', desc: 'Covering every business need' },
  { value: '100%', label: 'Custom Built', desc: 'Tailored to your workflows' },
  { value: '24/7', label: 'Reliable Support', desc: 'Always here when you need us' },
];

const whyUs = [
  {
    icon: Cpu,
    title: 'Innovative Technology',
    desc: 'Modern, scalable, and secure solutions built using the latest technologies to keep you ahead of the curve.',
  },
  {
    icon: BarChart3,
    title: 'Business-Focused Approach',
    desc: 'Every solution is designed around real business challenges and measurable, tangible outcomes.',
  },
  {
    icon: Settings,
    title: 'Custom Development',
    desc: 'Tailored platforms that align precisely with your business goals, processes, and team workflows.',
  },
  {
    icon: Zap,
    title: 'Automation Expertise',
    desc: 'Reduce manual effort, improve efficiency, and boost productivity through intelligent automation.',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    desc: 'Built with security-first architecture — your data and your customers\' data are always protected.',
  },
  {
    icon: Users,
    title: 'Dedicated Support',
    desc: 'A committed technical team providing ongoing maintenance to ensure smooth, uninterrupted operations.',
  },
];

const industries = [
  { icon: Building2, label: 'Financial Institutions' },
  { icon: ShoppingBag, label: 'Retail Businesses' },
  { icon: Cpu, label: 'Manufacturing' },
  { icon: Heart, label: 'Healthcare' },
  { icon: GraduationCap, label: 'Education' },
  { icon: Truck, label: 'Logistics' },
  { icon: Hotel, label: 'Hospitality' },
  { icon: Home, label: 'Real Estate' },
  { icon: Briefcase, label: 'Professional Services' },
  { icon: TrendingUp, label: 'Startups & SMEs' },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
        {/* Full-bleed background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero_grandcfae.png"
            alt="Business professional with technology"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
        </div>

        {/* Layered overlays for readability + brand */}
        {/* Dark base over entire image */}
        <div className="absolute inset-0 bg-[#0a0a0a]/70" />
        {/* Strong gradient from left: fully opaque → transparent (text side) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]/30" />
        {/* Red tint bleed from bottom-left for brand identity */}
        <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-[#dc0000]/12 to-transparent" />
        {/* Subtle top vignette */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
        {/* Red vertical accent line */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#dc0000]/60 to-transparent hidden lg:block" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="max-w-2xl xl:max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/40 bg-[#dc0000]/10 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-[#dc0000] animate-pulse-red" />
              <span className="text-[#dc0000] text-xs font-semibold tracking-widest uppercase">
                Technology Solutions
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6 drop-shadow-2xl">
              <span className="text-white">Technology</span>
              <br />
              <span className="text-white">That </span>
              <span className="text-gradient-red">Drives</span>
              <br />
              <span className="text-white">Business Growth</span>
            </h1>

            {/* Subheading */}
            <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              Grandcafe Productions empowers businesses with intelligent platforms — from CRM and WhatsApp API to automation and digital marketing — helping you work smarter and grow faster.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold text-lg rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-red-900/50 active:scale-95 group"
              >
                Start Your Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 hover:border-[#dc0000]/50 bg-white/5 backdrop-blur-sm hover:bg-[#dc0000]/10 text-white font-semibold text-lg rounded-xl transition-all duration-200"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6">
              {[
                '10+ Industries',
                'Custom Solutions',
                '24/7 Support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                  <CheckCircle2 size={15} className="text-[#dc0000]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#dc0000]/50 to-transparent" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl lg:text-5xl font-bold text-[#dc0000] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-white font-semibold mb-1">{stat.label}</div>
                <div className="text-white/40 text-sm">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#0a0a0a] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">What We Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              End-to-End Business{' '}
              <span className="text-gradient-red">Technology Solutions</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              From platform development to digital marketing, we cover every dimension of your digital transformation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Link
                  key={i}
                  href={service.href}
                  className="service-card group block bg-[#111111] border border-white/5 rounded-xl p-8 hover:border-[#dc0000]/20 transition-all duration-300 card-glow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#dc0000]/10 border border-[#dc0000]/20 flex items-center justify-center mb-6 group-hover:bg-[#dc0000]/20 transition-colors">
                    <Icon size={22} className="text-[#dc0000]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#dc0000] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">{service.desc}</p>
                  <div className="flex items-center gap-2 text-[#dc0000] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-4 border border-[#dc0000]/30 hover:border-[#dc0000] text-[#dc0000] font-semibold rounded-lg transition-all duration-200 hover:bg-[#dc0000]/5 group"
            >
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#0d0d0d] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#dc0000]/5 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
                <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Why Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                The Grandcafe{' '}
                <span className="text-gradient-red">Advantage</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                We combine deep technical expertise with a genuine understanding of business needs to deliver solutions that drive real, measurable impact.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[#dc0000] font-semibold hover:gap-3 transition-all"
              >
                Learn about our services <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#dc0000]/10 to-transparent rounded-2xl" />
              <div className="border border-[#dc0000]/20 rounded-2xl p-8 bg-[#111]/50 backdrop-blur">
                <blockquote className="text-white/70 text-lg leading-relaxed italic mb-6">
                  "To empower businesses with innovative technology solutions that simplify operations, strengthen customer relationships, and drive sustainable growth."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10">
                    <Image src="/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png" alt="Grandcafe Productions" fill className="object-contain" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Grandcafe Productions</p>
                    <p className="text-white/40 text-xs">Our Mission</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group p-6 rounded-xl bg-[#111]/60 border border-white/5 hover:border-[#dc0000]/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#dc0000]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc0000]/20 transition-colors">
                      <Icon size={18} className="text-[#dc0000]" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[#0a0a0a] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Industries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Solutions Across <span className="text-gradient-red">Every Sector</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From startups to enterprise, we serve businesses across a wide range of industries.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <div
                  key={i}
                  className="group flex flex-col items-center gap-3 p-6 rounded-xl border border-white/5 bg-[#111]/40 hover:border-[#dc0000]/30 hover:bg-[#dc0000]/5 transition-all duration-300 cursor-default"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#dc0000]/20 transition-colors">
                    <Icon size={18} className="text-white/50 group-hover:text-[#dc0000] transition-colors" />
                  </div>
                  <span className="text-white/60 group-hover:text-white text-sm text-center font-medium transition-colors leading-tight">
                    {ind.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#dc0000]/15 via-[#0a0a0a] to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#dc0000]/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#dc0000]/5 blur-[80px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/30 bg-[#dc0000]/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#dc0000]" />
            <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Let's Build Together</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Transform
            <br />
            <span className="text-gradient-red">Your Business?</span>
          </h2>

          <p className="text-white/60 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to automate operations, improve customer engagement, or build a custom digital platform — we're ready to make it happen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc0000] hover:bg-[#b91c1c] text-white font-semibold text-lg rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-red-900/50 active:scale-95 group"
            >
              Start a Conversation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/15 hover:border-white/30 text-white/80 hover:text-white font-semibold text-lg rounded-xl transition-all duration-200"
            >
              View Services
            </Link>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/30 text-sm">
            <a href="mailto:info@grandcafeproductions.com" className="hover:text-[#dc0000] transition-colors flex items-center gap-2">
              <span>info@grandcafeproductions.com</span>
            </a>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-[#dc0000]" />
            <a href="tel:+919446464195" className="hover:text-[#dc0000] transition-colors">
              +91 94464 64195
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
