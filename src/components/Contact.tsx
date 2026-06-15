"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowRight, Check, Loader2 } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full Stack Web App",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields.");
      return;
    }
    setLoading(true);
    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        projectType: "Full Stack Web App",
        message: ""
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="glow-orb w-[300px] h-[300px] bg-cyber-cyan/5 top-1/4 left-1/4 animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Copy and Channels */}
          <div className="lg:col-span-5 flex flex-col space-y-8 text-left">
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Let's Build <br />
                <span className="gradient-text-cyan-indigo">Something Scalable</span>.
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Whether you need a custom SaaS platform built from scratch, secure cloud infrastructure deployed on AWS, or network/operations automation consultations—let's discuss how to optimize your business.
              </p>
            </div>

            {/* Quick Contact Options */}
            <div className="flex flex-col space-y-4">
              <a
                href="mailto:contact@optiflow.co" // Placeholder email
                onClick={(e) => {
                  e.preventDefault();
                  alert("Opening email composition to: victor@optiflow.co");
                  window.location.href = "mailto:victor@optiflow.co";
                }}
                className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-900 hover:border-slate-800/80 hover:bg-slate-900 transition-all duration-300"
              >
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-cyber-cyan">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Email Me Directly</p>
                  <p className="text-sm text-white font-medium">victor@optiflow.co</p>
                </div>
              </a>

              <a
                href="https://wa.me/2348000000000" // General WhatsApp Nigeria placeholder
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-900 hover:border-slate-800/80 hover:bg-slate-900 transition-all duration-300"
              >
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">WhatsApp Chat</p>
                  <p className="text-sm text-white font-medium">Instant operational briefing</p>
                </div>
              </a>
            </div>

            {/* Social Icons Row */}
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-4">Connect Elsewhere</p>
              <div className="flex space-x-4">
                {[
                  { icon: <LinkedinIcon className="h-5 w-5" />, href: "#", label: "LinkedIn" },
                  { icon: <GithubIcon className="h-5 w-5" />, href: "#", label: "GitHub" },
                  { icon: <TwitterIcon className="h-5 w-5" />, href: "#", label: "Twitter" }
                ].map((social, sIdx) => (
                  <a
                    key={sIdx}
                    href={social.href}
                    className="p-3 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900 rounded-xl transition-all duration-300"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 border border-slate-900/60 relative overflow-hidden">
              
              <h3 className="text-xl font-bold text-white mb-6">Send a Project Brief</h3>
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="h-14 w-14 rounded-full bg-emerald-950/30 border border-emerald-500 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Project briefing sent successfully!</h4>
                    <p className="text-sm text-slate-400 mt-1 max-w-xs mx-auto">
                      Thank you. Victor will review your technical request and reply within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold uppercase tracking-wider text-cyber-cyan hover:underline mt-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Name */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Work Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Project Type */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="projectType" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Inquiry Topic</label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    >
                      <option className="bg-slate-950" value="Full Stack Web App">Full Stack Web App</option>
                      <option className="bg-slate-950" value="Cloud Ops / CI/CD Deployment">Cloud Ops / CI/CD Deployment</option>
                      <option className="bg-slate-950" value="IT Network Auditing">IT Network Auditing</option>
                      <option className="bg-slate-950" value="OptiFlow Enterprise Setup">OptiFlow Enterprise Setup</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Project Requirements</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Describe your workflows, stack preferences, or operation hurdles..."
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center space-x-2 py-4 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-slate-200 transition-colors duration-300 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-black" />
                        <span>Sending Briefing...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Briefing</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
