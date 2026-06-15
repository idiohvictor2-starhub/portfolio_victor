"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal as TerminalIcon, Sparkles, Cpu, Server, Network, Database } from "lucide-react";
import { useEffect, useState } from "react";

const terminalCommands = [
  { text: "victor@optiflow:~ $ ", delay: 100, isCode: true },
  { text: "optiflow init --env=production", delay: 1200, isCommand: true },
  { text: "⚡ Initializing operations architecture...", delay: 200 },
  { text: "✔ Grid system and warehouse data channels established.", delay: 400 },
  { text: "✔ Auto-scaling cloud cluster optimized in AWS.", delay: 300 },
  { text: "✔ Asset logs synced with Digital Inventory System.", delay: 400 },
  { text: "🚀 OptiFlow core nodes active. All systems nominal.", delay: 500 },
  { text: "victor@optiflow:~ $ ", delay: 1000, isCode: true },
  { text: "pm2 start ecosystem.config.js --env production", delay: 1500, isCommand: true },
  { text: "[PM2] Spawning 4 instances of OptiFlow Web App...", delay: 200 },
  { text: "● Instance 1 (Lagos Edge Node): ONLINE (0ms latency)", delay: 300 },
  { text: "● Instance 2 (Cloudflare CDN): ONLINE", delay: 200 },
  { text: "✔ Global reverse-proxy (Nginx/Cloudflare) configured.", delay: 400 },
  { text: "🎯 System ready. Building scalable digital systems.", delay: 500 }
];

export default function Hero() {
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (currentLineIndex >= terminalCommands.length) {
      // Loop the terminal animation
      const timer = setTimeout(() => {
        setTerminalLines([]);
        setCurrentLineIndex(0);
        setTypedText("");
      }, 5000);
      return () => clearTimeout(timer);
    }

    const command = terminalCommands[currentLineIndex];

    if (command.isCommand) {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex < command.text.length) {
          setTypedText((prev) => prev + command.text[charIndex]);
          charIndex++;
        } else {
          clearInterval(interval);
          setTerminalLines((prev) => [...prev, command.text]);
          setTypedText("");
          setCurrentLineIndex((prev) => prev + 1);
        }
      }, 40);
      return () => clearInterval(interval);
    } else {
      const timer = setTimeout(() => {
        if (command.isCode) {
          // Just print prompt without typing anim
          setTerminalLines((prev) => [...prev, command.text]);
        } else {
          setTerminalLines((prev) => [...prev, command.text]);
        }
        setCurrentLineIndex((prev) => prev + 1);
      }, command.delay);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg">
      {/* Glow Orbs */}
      <div className="glow-orb w-[300px] h-[300px] bg-cyber-cyan/15 top-1/4 left-10 animate-pulse-slow"></div>
      <div className="glow-orb w-[400px] h-[400px] bg-cyber-indigo/10 bottom-10 right-10 animate-pulse-slow [animation-delay:2.5s]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Typography and CTAs */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 w-fit"
          >
            <Sparkles className="h-4 w-4 text-cyber-cyan animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Founder & Systems Architect
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Building Scalable <br />
            <span className="gradient-text-cyan-indigo">Digital Systems</span> <br />
            for Modern Businesses.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-xl leading-relaxed"
          >
            I help businesses optimize operations, automate workflows, build scalable web applications, and deploy reliable cloud infrastructure. Based in Lagos, Nigeria.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-black bg-white hover:bg-slate-200 transition-colors duration-300 rounded-xl font-sans"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide text-white glass-card hover:bg-slate-900 rounded-xl"
            >
              Contact Me
            </a>

            <a
              href="#contact" // Link to email or contact section for resume requests
              onClick={() => alert("Resume download is coming soon! Please contact me to request my CV.")}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-400 hover:text-white transition-colors duration-300 rounded-xl hover:border-slate-700 border border-transparent"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Side: Animated Terminal and Cloud Visuals */}
        <div className="lg:col-span-5 relative">
          
          {/* Floating tech cards / indicators */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute -top-10 -left-6 z-20 hidden sm:flex items-center space-x-2 bg-slate-950/90 border border-slate-800 rounded-2xl px-4 py-2.5 shadow-2xl backdrop-blur-lg"
          >
            <div className="p-1.5 rounded-lg bg-cyber-cyan/10 text-cyber-cyan">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Cloud Operations</p>
              <p className="text-xs text-white font-semibold">AWS & DevOps Expert</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-8 -right-4 z-20 hidden sm:flex items-center space-x-2 bg-slate-950/90 border border-slate-800 rounded-2xl px-4 py-2.5 shadow-2xl backdrop-blur-lg"
          >
            <div className="p-1.5 rounded-lg bg-cyber-indigo/10 text-cyber-indigo">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Business Automation</p>
              <p className="text-xs text-white font-semibold">OptiFlow Operations</p>
            </div>
          </motion.div>

          {/* Code Terminal Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full aspect-[4/3] rounded-2xl border border-slate-800/80 bg-slate-950/70 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col font-mono"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/60 border-b border-slate-800/40">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="text-[11px] text-slate-500 flex items-center space-x-1 font-medium">
                <TerminalIcon className="h-3 w-3" />
                <span>victor-peter-shell.sh</span>
              </div>
              <div className="w-12"></div> {/* Spacer */}
            </div>

            {/* Terminal Content */}
            <div className="flex-1 p-5 overflow-y-auto text-left text-xs leading-relaxed text-slate-300 space-y-1.5 scrollbar-thin select-none">
              {terminalLines.map((line, idx) => {
                if (line.startsWith("victor@optiflow")) {
                  return (
                    <div key={idx} className="text-slate-400">
                      <span>{line}</span>
                    </div>
                  );
                } else if (line.includes("ONLINE") || line.includes("LIVE") || line.includes("✔") || line.includes("🚀")) {
                  return (
                    <div key={idx} className="text-emerald-400 font-semibold">
                      {line}
                    </div>
                  );
                } else if (line.includes("⚡") || line.includes("[PM2]")) {
                  return (
                    <div key={idx} className="text-amber-400">
                      {line}
                    </div>
                  );
                }
                return <div key={idx}>{line}</div>;
              })}

              {/* Typing cursor */}
              {currentLineIndex < terminalCommands.length && terminalCommands[currentLineIndex].isCommand && (
                <div className="text-slate-300">
                  <span className="text-slate-400">victor@optiflow:~ $ </span>
                  <span>{typedText}</span>
                  <span className="animate-pulse">|</span>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
