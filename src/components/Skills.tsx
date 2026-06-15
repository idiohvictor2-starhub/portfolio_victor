"use client";

import { Code, Cloud, HardDrive, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Full Stack Development",
    icon: <Code className="h-6 w-6 text-cyber-cyan" />,
    glowColor: "group-hover:border-cyber-cyan/40",
    skills: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "Tailwind CSS", "REST APIs"]
  },
  {
    category: "Cloud & DevOps",
    icon: <Cloud className="h-6 w-6 text-cyber-indigo" />,
    glowColor: "group-hover:border-cyber-indigo/40",
    skills: ["AWS", "Google Cloud", "Docker", "CI/CD Pipelines", "Linux Administration", "Nginx Configs", "Firebase", "Vercel", "Cloudflare CDN"]
  },
  {
    category: "IT Operations",
    icon: <HardDrive className="h-6 w-6 text-cyber-purple" />,
    glowColor: "group-hover:border-cyber-purple/40",
    skills: ["Network Management", "System Admin", "Asset & Device Mgmt", "Backup & Recovery", "Google Workspace", "Website Maintenance", "IT Infrastructure Audits"]
  },
  {
    category: "Business & Operations",
    icon: <Briefcase className="h-6 w-6 text-cyber-pink" />,
    glowColor: "group-hover:border-cyber-pink/40",
    skills: ["Process Optimization", "Inventory Control Systems", "Workflow Automation", "Production Operations", "Team Leadership", "Operations Strategy"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="glow-orb w-[300px] h-[300px] bg-cyber-purple/5 top-1/3 right-10 animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col space-y-4 mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Technical & Operational <span className="gradient-text-cyan-indigo">Expertise</span>.
          </h2>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((categoryData, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group glass-card rounded-3xl p-8 border border-slate-900/60 relative overflow-hidden flex flex-col justify-between`}
            >
              
              {/* Header */}
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    {categoryData.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{categoryData.category}</h3>
                </div>

                {/* Badges Container */}
                <div className="flex flex-wrap gap-2.5">
                  {categoryData.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3.5 py-1.5 text-xs font-medium text-slate-300 bg-slate-900/80 hover:text-white hover:bg-slate-800 border border-slate-800/80 rounded-full transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
