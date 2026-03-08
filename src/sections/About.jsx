import { Code2, Palette, Rocket, Shield } from "lucide-react";

const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code that stands the test of time.",
    },
    {
    icon: Palette,
    title: "UI Design",
    description: "Modern and responsive UI."
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Fast and optimized applications."
  },
  {
    icon: Shield,
    title: "Security",
    description: "Secure authentication & APIs."
  }
]

export const About = () => {
    return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
         { /*Left Column */}
         <div className="space-y-8">
           <div className="animate-fade-in">
           <span className="text-[var(--color-secondary-foreground)] text-sm font-medium tracking-wider uppercase">About Me</span> 
         </div>

         <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-[var(--color-secondary-foreground)]">
            Building the future,
            <span className="font-serif italic font-normal text-white"> one component at a time.</span>
         </h2>

         <div className="space-y-4 text-[var(--color-muted-foreground)] animate-fade-in animation-delay-200">
           
  <p>
    I'm a passionate MERN Stack Developer who enjoys building scalable,
    high-performance web applications with modern technologies. My expertise
    lies in MongoDB, Express.js, React, and Node.js, where I focus on creating
    seamless full-stack solutions that combine clean architecture with
    intuitive user experiences.
  </p>

  <p>
    Alongside development, I have strong problem-solving skills and a solid
    foundation in Data Structures and Algorithms. I have solved 400+ problems
    on LeetCode and consistently work on improving my logical thinking and
    coding efficiency. I also hold a CodeChef rating of 830, reflecting my
    commitment to competitive programming and continuous learning.
  </p>

  <p>
    I enjoy participating in hackathons, building real-world projects, and
    continuously exploring new technologies. My goal is to develop impactful
    digital products while writing clean, maintainable, and performance-driven
    code.
  </p>


         </div>

         <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
  <p className="text-lg font-medium italic text-foreground">
    "My mission is to build scalable, efficient, and user-centric web
    applications that not only solve real-world problems but also deliver
    seamless digital experiences. I strive to write clean, maintainable
    code that developers appreciate and users genuinely enjoy interacting
    with."
  </p>
</div>         
         </div>

         {/* Right Colum - Highlights */}
         <div className="grid sm:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <div 
              key={idx} 
              className="glass p-6 rounded-2xl animate-fade-in"
              style={{animationDelay: `${(idx+1) * 100}ms`}}
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center mb-4 hover:bg-[var(--color-primary)]/20">
                <item.icon className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--color-muted-foreground)]">{item.description}</p>
            </div>
          ))}
         </div>
        </div>           
      </div>
    </section>
    );
}