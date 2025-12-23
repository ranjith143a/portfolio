import { Link } from "react-scroll";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import photo from "../assets/photo.png";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-accent font-semibold tracking-wide uppercase">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-white leading-tight">
              Ranjith<br />
              <span className="text-gradient">Developer</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              I'm a passionate Software & Website Developer specializing in building exceptional digital experiences. 
              Currently crafting beautiful interfaces with React and Java.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="projects"
              smooth={true}
              offset={-100}
              duration={500}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-full text-white font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all cursor-pointer flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="contact"
              smooth={true}
              offset={-100}
              duration={500}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-bold hover:bg-white/10 transition-all cursor-pointer"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <SocialLink href="https://github.com/ranjith143a" icon={<Github />} />
            <SocialLink href="https://www.linkedin.com/in/ranjith-a-228419348/" icon={<Linkedin />} />
            <SocialLink href="mailto:aranjithckm@gmail.com" icon={<Mail />} />
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative lg:h-[600px] flex items-center justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-3xl animate-pulse" />

<div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl bg-card">

  {/* Glow background */}
  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-30 blur-3xl animate-pulse" />

  {/* Image container */}
  <div
    className="
      relative
      w-full
      h-full
      pt-10
      rounded-full
      overflow-hidden
      border-4
      border-blue-500
      shadow-[0_0_40px_rgba(59,130,246,0.6)]
      bg-card
      transition-all
      duration-500
      ease-in-out
      group-hover:shadow-[0_0_60px_rgba(59,130,246,0.9)]
    "
  >
    <img
      src={photo}
      alt="Ranjith"
      className="w-full h-full object-contain scale-130"
    />
  </div>

</div>


            {/* Floating Cards (Static without animation) */}
            <div className="absolute -top-10 -right-10 glass-card p-4 rounded-2xl flex items-center gap-3 z-10">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                <span className="font-bold">React</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Specialized in</p>
                <p className="font-bold text-white">Modern UI</p>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-10 glass-card p-4 rounded-2xl flex items-center gap-3 z-10">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center text-orange-400">
                <span className="font-bold">Java</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Expert in</p>
                <p className="font-bold text-white">Backend Dev</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Plain React version of SocialLink
function SocialLink({ href, icon }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}
