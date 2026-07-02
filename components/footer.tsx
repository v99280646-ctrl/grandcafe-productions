import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, ArrowRight } from 'lucide-react';

const services = [
  { label: 'Business Platform', href: '/services#platform' },
  { label: 'CRM Platform', href: '/services#crm' },
  { label: 'Communication Platform', href: '/services#communication' },
  { label: 'WhatsApp API Solutions', href: '/services#whatsapp' },
  { label: 'Business Automation', href: '/services#automation' },
  { label: 'Digital Marketing', href: '/services#marketing' },
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

const industries = [
  'Financial Institutions',
  'Retail Businesses',
  'Healthcare',
  'Education',
  'Logistics',
  'Real Estate',
];

const currentYear = 2026;

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <Image src="/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png" alt="Grandcafe Productions" fill className="object-contain" />
              </div>
              <div>
                <span className="text-white font-bold text-lg block leading-tight">Grandcafe</span>
                <span className="text-[#dc0000] text-xs font-semibold tracking-widest uppercase">Productions</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Technology and marketing solutions that empower businesses to streamline operations and accelerate growth.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:info@grandcafeproductions.com"
                className="flex items-center gap-3 text-white/50 hover:text-[#dc0000] transition-colors text-sm group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#dc0000]/10 transition-colors">
                  <Mail size={14} />
                </div>
                info@grandcafeproductions.com
              </a>
              <a
                href="tel:+919446464195"
                className="flex items-center gap-3 text-white/50 hover:text-[#dc0000] transition-colors text-sm group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#dc0000]/10 transition-colors">
                  <Phone size={14} />
                </div>
                +91 94464 64195
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
              <span className="text-[#dc0000]">/</span> Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="text-[#dc0000] opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 transition-transform" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
              <span className="text-[#dc0000]">/</span> Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="text-[#dc0000] opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mt-8 mb-4">
              <span className="text-[#dc0000]">/</span> Industries
            </h3>
            <ul className="space-y-2">
              {industries.map((ind) => (
                <li key={ind} className="text-white/40 text-sm">
                  {ind}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
              <span className="text-[#dc0000]">/</span> Ready to Grow?
            </h3>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Let's build something great together. Reach out to discuss your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#dc0000] hover:bg-[#b91c1c] text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-red-900/30 group"
            >
              Start a Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="mt-8 p-4 border border-white/5 rounded-lg bg-white/2">
              <p className="text-white/30 text-xs uppercase tracking-wider mb-2">Our Mission</p>
              <p className="text-white/60 text-sm italic leading-relaxed">
                "Empower businesses with innovative technology that simplifies operations and drives sustainable growth."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-sm">
              &copy; {currentYear} Grandcafe Productions. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-white/20 text-sm">
              <span>Technology That Drives Business Growth</span>
              <span className="w-1 h-1 rounded-full bg-[#dc0000] mx-2"></span>
              <span>India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
