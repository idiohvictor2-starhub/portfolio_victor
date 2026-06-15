"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2, Server, Package, Globe, Database, Cpu } from "lucide-react";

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

const projectsData = [
  {
    title: "OptiFlow Operations Platform",
    desc: "Smart enterprise operational workflow management platform designed to automate internal team handoffs, optimize logistics flow, and provide real-time dashboard tracking.",
    icon: <Cpu className="h-6 w-6 text-cyber-cyan" />,
    problem: "Manual spreadsheet operations and fragmented logs resulted in slower product shipments and visual blindness over store levels.",
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "AWS EC2/S3"],
    results: "40% faster order processing cycle, 100% digital asset accountability, and simplified production handoffs.",
    demoLink: "#contact",
    githubLink: "#"
  },
  {
    title: "Corporate Website Management System",
    desc: "A custom central hub for multi-client website optimizations, automated SEO indexing, security patches, lead captures, and high-performance CDN management.",
    icon: <Globe className="h-6 w-6 text-cyber-indigo" />,
    problem: "High web server downtime during traffic spikes and slow search engine indexing causing lost business opportunities.",
    stack: ["React", "Node.js", "PostgreSQL", "Nginx", "Docker", "Cloudflare API"],
    results: "Maintained 99.99% system uptime, 3x faster page-speed index scores, and fully automated daily backup rotations.",
    demoLink: "#contact",
    githubLink: "#"
  },
  {
    title: "Digital Inventory & Audit System",
    desc: "An IT asset tracking system and ledger designed for compliance monitoring, automatic device allocations, backup logs, and automated low-stock warnings.",
    icon: <Package className="h-6 w-6 text-cyber-purple" />,
    problem: "Asset slippage and manual audits taking days of operational efforts and leading to device misallocations.",
    stack: ["React", "Express", "PostgreSQL", "Docker", "Linux Shell", "Cron jobs"],
    results: "Zero asset leakage since implementation, instant Excel audit compliance sheets, and automated SMS alerts.",
    demoLink: "#contact",
    githubLink: "#"
  },
  {
    title: "Cloud Deployment Infrastructure",
    desc: "A production-ready infrastructure blueprint supporting automated CI/CD code builds, Docker containers orchestration, and reverse proxies.",
    icon: <Server className="h-6 w-6 text-cyber-cyan" />,
    problem: "Hour-long manual deployments leading to production errors and lack of sandbox staging workspaces for testing.",
    stack: ["Docker", "GitHub Actions", "AWS (ECR/ECS)", "Linux", "Cloudflare DNS"],
    results: "CI/CD code deployments reduced to 4 minutes, zero downtime rollouts, and secured TLS connection architectures.",
    demoLink: "#contact",
    githubLink: "#"
  },
  {
    title: "Warehouse Operations Dashboard",
    desc: "A real-time data analytical dashboard designed for yogurt processing and food warehouse facilities to measure batch tracking and machinery uptime.",
    icon: <Database className="h-6 w-6 text-cyber-pink" />,
    problem: "Slow paper audits causing delayed management reactions to assembly-line bottlenecks.",
    stack: ["React", "Node.js", "MongoDB", "WebSockets", "Chart.js"],
    results: "Real-time production capacity mapping, visual alerts for downtime, and 15% optimization in batch yield output.",
    demoLink: "#contact",
    githubLink: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/20">
      <div className="glow-orb w-[400px] h-[400px] bg-cyber-cyan/5 bottom-20 left-10 animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col space-y-4 mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">Case Studies</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured Projects & <span className="gradient-text-cyan-indigo">Systems Built</span>.
          </h2>
          <p className="text-slate-400 max-w-lg">
            A showcase of production-ready web platforms, cloud networks, and business automations that deliver measurable operational efficiency.
          </p>
        </div>

        {/* Project List */}
        <div className="flex flex-col space-y-12">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 md:p-10 border border-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden group"
            >
              
              {/* Left Column: Project details */}
              <div className="lg:col-span-7 flex flex-col space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl">
                    {project.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyber-cyan transition-colors duration-200">
                    {project.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  {project.desc}
                </p>

                {/* Problem & Results Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950/50 border border-slate-900 rounded-2xl p-4.5">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1.5">The Bottleneck</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="bg-emerald-950/15 border border-emerald-900/30 rounded-2xl p-4.5">
                    <p className="text-[10px] text-emerald-500 uppercase font-bold tracking-wider mb-1.5 flex items-center space-x-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Business Impact</span>
                    </p>
                    <p className="text-xs text-emerald-100/90 leading-relaxed font-medium">{project.results}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Tech stack + CTA Buttons */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 lg:pl-6 lg:border-l border-slate-900">
                <div>
                  <h4 className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-3.5">Tech Stack Infrastructure</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1.5 text-xs text-slate-300 bg-slate-900 border border-slate-800 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <a
                    href={project.demoLink}
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 py-3 text-xs font-semibold uppercase tracking-wider text-black bg-white hover:bg-slate-200 transition-colors duration-300 rounded-xl"
                  >
                    <span>Request Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.githubLink}
                    onClick={(e) => {
                      if(project.githubLink === "#") {
                        e.preventDefault();
                        alert("Repository is private for client confidentiality. Contact for detailed walk-throughs.");
                      }
                    }}
                    className="p-3 text-slate-400 hover:text-white border border-slate-800 bg-slate-900/40 hover:bg-slate-900 rounded-xl transition-colors duration-300"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
