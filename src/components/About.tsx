"use client";

import { motion } from "framer-motion";
import { Shield, Settings, Zap, ArrowRight, BarChart2 } from "lucide-react";

export default function About() {
  const stats = [
    { value: "6+", label: "Years Operations & IT" },
    { value: "99.9%", label: "System Uptime Maintained" },
    { value: "10x", label: "Workflow Efficiency Gain" },
    { value: "OptiFlow", label: "Operations Platform" }
  ];

  const focusAreas = [
    {
      icon: <Settings className="h-6 w-6 text-cyber-cyan" />,
      title: "Operations & Automation",
      desc: "Distilling 6+ years of production and warehouse operations into automated code scripts and workflow triggers."
    },
    {
      icon: <Zap className="h-6 w-6 text-cyber-indigo" />,
      title: "Full-Stack System Architecture",
      desc: "Building low-latency responsive user interfaces on React/Next.js backended by secure APIs and cloud layers."
    },
    {
      icon: <Shield className="h-6 w-6 text-cyber-purple" />,
      title: "IT Audits & Security",
      desc: "Auditing network infrastructure, database recoveries, assets and client databases to ensure zero data leaks."
    },
    {
      icon: <BarChart2 className="h-6 w-6 text-cyber-pink" />,
      title: "Founder-Level Leadership",
      desc: "Bridging the gap between engineering complexity and core business metrics to maximize company margins."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col space-y-4 mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">About Me</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            The Intersection of <span className="gradient-text-cyan-indigo">Operations</span> & <span className="gradient-text-cyan-indigo">Tech</span>.
          </h2>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Bio */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-slate-300 leading-relaxed text-base">
            <p>
              I am <strong className="text-white">Victor Peter</strong>, a technology builder and CEO/Founder of <strong>OptiFlow</strong>. My journey is unique: I started deep in warehouse, logistics, and operational management. Working on the frontlines of food processing, yogurt production, and store inventory management, I saw firsthand the bottlenecks, inefficiencies, and manual labor that slow down modern enterprises.
            </p>
            <p>
              Determined to solve these challenges, I transitioned into full-stack engineering, cloud architecture, and IT operations. This combination allows me to approach software development with a rare business operations mindset. I don't just build code; I build business-driven automated solutions.
            </p>
            <p>
              From auditing secure IT infrastructure as an IT Officer at Ark Technologies Group, to leading operations at Reelfruit, I bring leadership, technical competence, and a obsession with operational efficiency. My passion is building software that optimizes workflow systems, automates manual logistics, and deploys scalable web systems on robust cloud servers.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass-panel rounded-2xl p-4 border border-slate-900">
                  <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    <span className="gradient-text-cyan-indigo">{stat.value}</span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Core Focus Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {focusAreas.map((area, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-6 border border-slate-900 flex flex-col space-y-4"
              >
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl w-fit">
                  {area.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{area.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
