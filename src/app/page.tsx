import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-cyber-cyan/30 selection:text-white">
      {/* Background radial spotlights */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[40%] left-[10%] w-[80%] h-[60%] rounded-full bg-gradient-to-b from-cyber-cyan/5 via-cyber-indigo/5 to-transparent blur-[120px]"></div>
        <div className="absolute top-[30%] -right-[20%] w-[60%] h-[50%] rounded-full bg-gradient-to-b from-cyber-purple/5 to-transparent blur-[100px]"></div>
      </div>

      <Navbar />

      <main className="flex-1 flex flex-col relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

