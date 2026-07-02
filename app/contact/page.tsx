'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, ArrowRight, CheckCircle2, Loader2, MessageSquare, Zap, Clock } from 'lucide-react';

const services = [
  'Business Platform Development',
  'CRM Platform',
  'Communication Platform',
  'WhatsApp API Solutions',
  'Business Automation',
  'Digital Marketing',
  'Other',
];

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@grandcafeproductions.com',
    href: 'mailto:info@grandcafeproductions.com',
    desc: 'We respond within 24 hours',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 94464 64195',
    href: 'tel:+919446464195',
    desc: 'Mon – Sat, 9AM – 6PM IST',
  },
  {
    icon: MessageSquare,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/919446464195',
    desc: 'Fastest way to reach us',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#dc0000]/8 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dc0000]/20 bg-[#dc0000]/5 mb-6">
              <span className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Contact Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Let's Build Something
              <br />
              <span className="text-gradient-red">Great Together</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed max-w-2xl">
              Whether you have a clear brief or just a vague idea, we'd love to hear from you. Tell us about your project and let's explore the possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="bg-[#0a0a0a] pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Company Badge */}
              <div className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-[#111]/60">
                <div className="relative w-14 h-14 flex-shrink-0">
                  <Image src="/image.png" alt="Grandcafe Productions" fill className="object-contain" />
                </div>
                <div>
                  <p className="text-white font-bold">Grandcafe Productions</p>
                  <p className="text-[#dc0000] text-xs font-semibold tracking-wider uppercase">Technology Solutions</p>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-start gap-4 p-5 rounded-2xl border border-white/5 bg-[#111]/60 hover:border-[#dc0000]/20 hover:bg-[#dc0000]/5 transition-all duration-300"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#dc0000]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc0000]/20 transition-colors">
                        <Icon size={20} className="text-[#dc0000]" />
                      </div>
                      <div>
                        <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{info.label}</p>
                        <p className="text-white font-semibold group-hover:text-[#dc0000] transition-colors text-sm">
                          {info.value}
                        </p>
                        <p className="text-white/40 text-xs mt-1">{info.desc}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Why get in touch */}
              <div className="p-6 rounded-2xl border border-[#dc0000]/15 bg-[#dc0000]/5">
                <h3 className="text-white font-bold mb-4">Why Reach Out?</h3>
                <div className="space-y-3">
                  {[
                    { icon: Zap, text: 'Free initial consultation' },
                    { icon: Clock, text: 'Response within 24 hours' },
                    { icon: CheckCircle2, text: 'No commitment required' },
                    { icon: MessageSquare, text: 'Discuss any size project' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-center gap-3">
                        <Icon size={14} className="text-[#dc0000]" />
                        <span className="text-white/60 text-sm">{item.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="border border-white/5 rounded-2xl bg-[#111]/60 p-8 lg:p-10">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#dc0000]/15 flex items-center justify-center mb-6">
                      <CheckCircle2 size={32} className="text-[#dc0000]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                    <p className="text-white/60 max-w-md">
                      Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
                      }}
                      className="mt-8 px-6 py-3 border border-white/10 text-white/70 hover:text-white hover:border-white/20 rounded-lg transition-all text-sm"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                    <p className="text-white/50 text-sm mb-8">Fill in the form below and we'll get back to you shortly.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-white/60 text-sm mb-2">
                            Full Name <span className="text-[#dc0000]">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-white/60 text-sm mb-2">
                            Email Address <span className="text-[#dc0000]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@company.com"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="phone" className="block text-white/60 text-sm mb-2">
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="company" className="block text-white/60 text-sm mb-2">
                            Company Name
                          </label>
                          <input
                            id="company"
                            name="company"
                            type="text"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your Company"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-white/60 text-sm mb-2">
                          Service of Interest
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm appearance-none"
                          style={{ color: formData.service ? 'white' : 'rgba(255,255,255,0.25)' }}
                        >
                          <option value="" disabled style={{ background: '#111', color: 'rgba(255,255,255,0.4)' }}>
                            Select a service...
                          </option>
                          {services.map((s) => (
                            <option key={s} value={s} style={{ background: '#111', color: 'white' }}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-white/60 text-sm mb-2">
                          Your Message <span className="text-[#dc0000]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project, goals, or any questions you have..."
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-[#dc0000]/50 focus:bg-[#dc0000]/5 transition-all text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#dc0000] hover:bg-[#b91c1c] disabled:opacity-60 text-white font-semibold rounded-lg transition-all hover:shadow-xl hover:shadow-red-900/30 active:scale-[0.98] group"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>

                      <p className="text-white/30 text-xs text-center">
                        By submitting this form, you agree to be contacted by our team regarding your inquiry.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
