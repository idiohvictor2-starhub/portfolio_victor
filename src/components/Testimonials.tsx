"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonialsData = [
  {
    quote: "Victor built a custom logistics dashboard for our distribution warehouse. Because of his background in warehouse store management, he immediately understood our layouts and bottlenecks, coding features we didn't even realize we needed. Our order dispatch is now 40% faster and completely digital.",
    author: "Emeka Nwosu",
    role: "Managing Director, Landmark Wholesale Distributors",
    rating: 5
  },
  {
    quote: "Victor is a rare type of systems engineer. At Ark Technologies, he took complete charge of network uptime, asset auditing, and database backup configurations. His automated shell scripts reduced backup verification errors to zero, ensuring our client databases were 100% secure.",
    author: "Gbenga Adebayo",
    role: "Senior IT Infrastructure Lead, Ark Technologies",
    rating: 5
  },
  {
    quote: "As a co-founder and developer, Victor's strongest asset is his business-minded approach to software. He doesn't just build code; he builds operational efficiency. Under his technical leadership, the OptiFlow core application was shipped on time and built to scale on AWS.",
    author: "Tunde Bakare",
    role: "Partner & Operations Consultant, OptiFlow",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-slate-950/20">
      <div className="glow-orb w-[300px] h-[300px] bg-cyber-pink/5 top-1/4 right-1/4 animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col space-y-4 mb-16 text-center items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyber-cyan">Recommendations</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Trusted by <span className="gradient-text-cyan-indigo">Industry Professionals</span>.
          </h2>
          <p className="text-slate-400 max-w-md mt-2 text-sm md:text-base">
            Feedback from clients, directors, and partners regarding technical depth, reliable deployments, and system performance.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonialsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card rounded-3xl p-8 border border-slate-900 flex flex-col justify-between relative overflow-hidden group"
            >
              
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-slate-900 group-hover:text-cyber-cyan/10 transition-colors duration-300 pointer-events-none">
                <Quote className="h-16 w-16" />
              </div>

              <div className="flex flex-col space-y-6 relative z-10">
                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(item.rating)].map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-cyber-cyan text-cyber-cyan" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-300 text-sm md:text-base leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author details */}
              <div className="mt-8 pt-6 border-t border-slate-900 relative z-10">
                <p className="text-sm font-bold text-white tracking-wide">{item.author}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.role}</p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
