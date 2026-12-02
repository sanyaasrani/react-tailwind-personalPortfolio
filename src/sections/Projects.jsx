import { Github,  ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
    
{
    title: "NetWatch",
    description:
      "Real-time network traffic analyzer and intrusion detection system that captures TCP/UDP packets, detects suspicious activities like port scanning, and generates live security alerts.",
    image: "/Projects/netwatch.png",
    tags: ["Python", "Scapy", "React", "Node.js", "Express.js", "Socket.IO", "MongoDB","Vercel", "Render"],
    link: "https://netwatch-frontend-nine.vercel.app",
    github: "https://github.com/sanyaasrani/NetWatch",
},


{
    title: "AI Interview Preparation Platform",
    description:
      "AI-powered interview preparation platform that analyzes resumes and generates personalized interview reports using Gemini AI, with secure authentication and PDF processing.",
    image: "/Projects/ytGen-ai.jpeg",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Gemini AI", "JWT", "Multer", "PDF Parsing","Vercel", "Render"],
    link: "https://yt-genai-two.vercel.app/",
    github: "https://github.com/sanyaasrani/YT_GENAI",
},

    {
        title: "HealthCare website",
        description:
          "Responsive healthcare website with doctor profiles and appointment interface built using React and Bootstrap.",
        image: "/Projects/p1.jpeg",
        tags: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Rest APIs"],
        link: "https://devpost.com/software/sakhihealth",
        github: "#",

    },
    {
        title: "FinSafe website",
        description:
          "FinSafe is a secure fintech data-sharing platform developed during a hackathon to enable compliant and transparent data exchange between financial institutions. The system integrates tokenization, smart contracts, and real-time monitoring to ensure high levels of security and trust.I worked on the frontend dashboard development, designing an intuitive interface that allows users to monitor transactions, manage permissions, and visualize security features effectively.",
        image: "/Projects/P2.png",
        tags: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Rest APIs"],
        link: "https://spiffy-pie-e6faf2.netlify.app/",
        github: "#",

    },
    {
        title: "Personal Portfolio website",
        description: "A modern personal portfolio website showcasing my projects, skills, and achievements with a responsive design and smooth UI built using React and Tailwind CSS.",
        image: "/Projects/p3.png",
        tags: ["React", "TailwindCSS"],
        link: "#",
        github: "#",

    },
]

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
        {/* Bg glows */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
            {/* Section header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-[var(--color-secondary-foreground)] text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-[var(--color-secondary-foreground)]">
                    Projects that
                    <span className="font-serif italic font-normal text-white"> make an impact.</span>
                </h2>
                <p className="text-[var(--color-muted-foreground)] animate-fade-in animation-delay-200">
                    A selection of my recent work, from complex web applications to
                    innovative tools that solve real-world problems.
                </p>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, idx) => (
                    <div key={idx} 
                    className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
                    style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                    >
                      {/* Image */}
                      <div className="relative overflow-hidden aspect-video">
                        <img 
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"    
                        />
                        <div
                          className="absolute inset-0
                          bg-gradient-to-t from-[var(--color-card)]
via-[var(--color-card)]/50
                           to-transparent opacity-60"
                           />
                           {/* Overlay Links */}
                           <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                             <a href={project.link} className="p-3 rounded-full glass hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-foreground)] transition-all">
                               <ArrowUpRight className="w-5 h-5"/> 
                             </a>
                             <a href={project.github} className="p-3 rounded-full glass hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-foreground)] transition-all">
                                <Github className="w-5 h-5"/>
                             </a>
                             </div>
                           </div>

                           {/* Content */}
                           <div className="p-6 space-y-4">
                            <div className="flex items-start justify-between">
                              <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                              <ArrowUpRight 
                                className="w-5 h-5
                                text-[var(--color-muted-foreground)] group-hover:text-[var(--color-primary)]
                                group-hover:translate-x-1
                                group-hover:-translate-y-1 transition-all"
                              />  
                            </div>
                            <p className="text-[var(--color-muted-foreground)]">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {project.tags.map((tag, tagIdx) => (
                                <span 
                                  key={tagIdx}
                                  className="px-3 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-medium border border-border/50 text-[var(--color-muted-foreground)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-all duration-300">{tag}</span>
                            ))}
                            </div>
                           </div>
                      </div>
                ))}
            </div>

            {/* View All CTA  */}
            <div className="text-center mt-12 animate-fade-in animation-delay-500">
                <AnimatedBorderButton>
                  View All Projects
                  <ArrowUpRight className="w-5 h-5" />
                </AnimatedBorderButton>
            </div>
        </div>        
    </section>
   );
}