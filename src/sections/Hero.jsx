import {Button} from "@/components/Button";
import { ArrowRight, ChevronDown, Download, Github, Linkedin, Twitter } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "REST APIs",
    "Express.js",
    "Tailwind CSS",
    "Figma",
    "Git",
    "GitHub Actions",

];
export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img src="/Projects/pc.jpeg" alt="Hero image" className="w-full h-full object-cover opacity-40"/>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background"/>
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
            <div className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                style={{
                    backgroundColor: "#20B2A6",
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 5}s`,
                }}
            />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column - Text Content  */}
        <div className="space-y-8">
  <div className="animate-fade-in">
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[var(--color-primary)]">
      
      <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-pulse"></span>
      
      MERN Stack Developer

    </span>
  </div>

  {/* Headline */}
  <div className="space-y-4">
    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
        Crafting <span className="text-primary glow-text">digital</span>
        <br />
        experiences with
        <br />
        <span className="font-serif italic font-normal text-white">
            precision.
        </span>
    </h1>
    <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animate-delay-200">
        Hi, I'm Sanya Asrani, a third-year Information Technology student at Rajiv Gandhi 
        Institute of Petroleum Technology and a MERN stack developer who enjoys creating 
        scalable, efficient, and user-focused web applications.
    </p>
  </div>

  {/* CTAs */}
  <div className="flex flex-wrap gap-4 animate-fade-in animate-delay-300">
   <a href="#contact">
    <Button size="lg">
    Contact Me<ArrowRight className="w-5 h-5"/>
    </Button>
   </a>
    <button className="">
        {/* Animated SVG Border */}
        <svg
    className="absolute left-0 top-0 w-full h-full pointer-events-none"
    viewBox="0 0 200 60"
    preserveAspectRatio="none"
    style={{ overflow: "visible" }}
  >
    <path
      d="M 30,1 
         A 29,29 0 0 1 30,59 
         L 170,59 
         A 29,29 0 0 1 170,1 
         Z"
      fill="none"
      stroke="var(--color-primary)"
      strokeWidth="2"
      strokeDasharray="400 550"
      strokeDashoffset="400"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="download-cv-path"
    />
  </svg>

    </button>
   <a href="./Projects/SANYAASRANI-RESUME.pdf" Download> 
    <AnimatedBorderButton >
      <Download className="w-5 h-5"/>
        Download CV
    </AnimatedBorderButton>
   </a>
  </div>

  {/* Social Links  */}
  <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
    <span className="text-sm text-muted-foreground">Follow:</span>
    {[
       { icon: Github, href: 'https://github.com/sanyaasrani' },
       { icon: Linkedin, href: 'https://linkedin.com/in/sanya-asrani-5b7416292/' },
    ].map((social, idx) => (
        <a key={idx} href={social.href}
        className="p-2 rounded-full glass hover:bg-[var(--color-primary)]/10 hover: text-[var(--color-primary)] transition-all duration-300"
        >
        {<social.icon className="w-5 h-5" />}
        </a>
    ))}
  </div>
</div>

        {/* Right Column - Profile Image */}
        <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0
              rounded-3xl bg-gradient-to-br
              from-primary/30 via-transparent
              to-primary/10 blur-2xl animate-pulse"
              />
               <div className="relative glass rounded-3xl p-2 glow-border">
                 <img src ="/Projects/dev2.jpg" alt="Sanya Asrani" 
                 className="w-full aspect-[4/5] object-cover rounded-2xl"/>

                 {/* Floating Badge */}
                 <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3  bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">
                          Available for work
                        </span>
                    </div>
                 </div>

                 {/* Stats Badge */}
                 <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                    <div className="text-2xl font-bold text-[var(--color-primary)]">Developer</div>
                    
                 </div>
               </div> 
            </div>
        </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
            <p className="text-sm text-muted-foreground mb-6 text-center">
               Technologies I work with
            </p>
            <div className="relative overflow-hidden">
                <div className="flex animate-marquee">
                   {[...skills, ...skills].map((skill, idx) => (
                    <div key={idx} className="flex-shrink-0 px-8 py-4">
                        <span className="whitespace-nowrap text-xl font-semibold text-[var(--color-muted-foreground)]/50 hover:text-[var(--color-muted-foreground)] transition-colors">{skill}</span>
                    </div>
                   ))} 
                </div>
            </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2
      animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] transition-colors duration-300" 
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};