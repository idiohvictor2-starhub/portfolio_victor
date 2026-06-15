"use client";

import { motion } from "framer-motion";
import { Briefcase, Building, Clipboard, Layers, Flame } from "lucide-react";

const timelineData = [
  {
    role: "CEO & Founder",
    company: "OptiFlow",
    period: "2024 - Present",
    icon: <Briefcase className="h-5 w-5 text-cyber-cyan" />,
    color: "border-cyber-cyan/50",
    glow: "shadow-cyber-cyan/25",
    description: "Launched OptiFlow to address operational flow bottlenecks in small and medium enterprises. Lead engineering, project scopes, cloud provisioning, and systems automation, transforming manual spreadsheets into robust Web Apps.",
    details: ["Architecture of automated workflow routers", "Next.js & AWS auto-scaled application stacks", "Client integrations reducing order delivery times"]
  },
  {
    role: "IT Officer",
    company: "Ark Technologies Group",
    period: "2022 - 2024",
    icon: <Building className="h-5 w-5 text-cyber-indigo" />,
    color: "border-cyber-indigo/50",
    glow: "shadow-cyber-indigo/25",
    description: "Managed internal IT infrastructure, client database security, VPN tunnels, router settings, and automated backup nodes. Directed hardware assets management and performed comprehensive IT configuration audits.",
    details: ["Supervised corporate network infrastructure & user setups", "Reduced backup failures by 95% via Cron-automated recovery nodes", "Conducted asset management and hardware audit checks"]
  },
  {
    role: "Store Lead",
    company: "Reelfruit",
    period: "2020 - 2022",
    icon: <Clipboard className="h-5 w-5 text-cyber-purple" />,
    color: "border-cyber-purple/50",
    glow: "shadow-cyber-purple/25",
    description: "Oversaw store logistics, inbound stock audits, packaging lines distribution, and led store operations. Developed digital reporting workflows that replaced manual physical logs.",
    details: ["Optimized inventory logs minimizing stock differences", "Spearheaded digital transformation of stock dispatch reports", "Led store staff of 8+ workers"]
  },
  {
    role: "Production Lead",
    company: "Yogurt Manufacturing Facility",
    period: "2018 - 2020",
    icon: <Flame className="h-5 w-5 text-cyber-pink" />,
    color: "border-cyber-pink/50",
    glow: "shadow-cyber-pink/25",
    description: "Managed batch manufacturing processing, recipe proportions monitoring, equipment sterilization procedures, and production logistics operations.",
    details: ["Maximized equipment uptime metrics", "Coordinated raw material supplies to ensure smooth output flows", "Documented weekly production logs and safety reports"]
  },
  {
    role: "Operations & Warehouse Logistics",
    company: "Operations Leadership",
    period: "2016 - 2018",
    icon: <Layers className="h-5 w-5 text-slate-400" />,
    color: "border-slate-700/50",
    glow: "shadow-slate-500/10",
    description: "Gained core physical operations experience in tracking warehouse dispatches, supply operations, cataloging inventory, and understanding physical constraints.",
    details: ["Managed supply shipments and goods receipts", "Drafted standard storage operating protocols"]
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="glow-orb w-[300px] h-[300px] bg-cyber-indigo/5 bottom-1/3 left-10 animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col space-y-4 mb-20 text-center items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">Career Roadmap</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            The Journey to <span className="gradient-text-cyan-indigo">Tech Leadership</span>.
          </h2>
          <p className="text-slate-400 max-w-md mt-2 text-sm md:text-base">
            From managing physical logistics in food production to constructing cloud infrastructures and founding a workflow software platform.
          </p>
        </div>

        {/* Vertical Timeline container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central bar */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-gradient-to-b from-cyber-cyan via-cyber-indigo to-slate-800 transform md:-translate-x-1/2"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row ${
                    isEven ? "md:flex-row-reverse" : ""
                  } relative items-start md:items-center`}
                >
                  {/* Timeline Badge (Center Dot) */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                    <div className={`p-2.5 rounded-full bg-slate-950 border-2 ${item.color} shadow-lg ${item.glow} hover:scale-110 transition-transform duration-300`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Empty space for alignment */}
                  <div className="hidden md:block md:w-1/2"></div>

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 border border-slate-900/60 inline-block w-full">
                      {/* Period & Title */}
                      <span className="text-xs font-semibold text-cyber-cyan uppercase tracking-wider">{item.period}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{item.role}</h3>
                      <h4 className="text-xs text-slate-400 font-medium mb-4 flex items-center md:justify-start gap-1 justify-start">
                        <span className={`inline-block h-1.5 w-1.5 rounded-full ${isEven ? "md:bg-cyber-cyan" : "bg-cyber-cyan"}`}></span>
                        {item.company}
                      </h4>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                      {/* Sub points */}
                      <div className={`flex flex-col gap-1.5 text-xs text-slate-300 font-mono ${isEven ? "md:items-end" : "items-start"}`}>
                        {item.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-1.5">
                            <span className="text-cyber-indigo">&gt;</span>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
