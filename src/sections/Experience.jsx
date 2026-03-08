const experiences = [
    {
        period: "2024",
        title: "Myntra Hackathon",
        description:
          "My team, MYNTRA-JSS has soared into the top 1800 teams after the ideation phase.",
        image: "/Projects/Myntra.jpeg",
    },
    {
        period: "2025",
        title: "Canara Suraksha Hackathon",
        description:
          "My team, FinSafe has soared into the top 105 teams after the ideation phase.",
        image: "/Projects/canara.png",
    },
    {
    period: "Jan 2024 - Oct 2024",
    title: "Student Team Relation Coordinator",
    description:
      "Google Developer Student Clubs (GDSC)",
  },

  {
    period: "Aug 2024 - May 2025",
    title: "Alumni Cell Co-Head",
    description:
      "Social Council",
  },
  {
    title: "Leetcode Coding Profile",
    description:
      "Top 5% globally on LeetCode.",
  },
]
export const Experience = () => {
    return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
        h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
        />

        <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="max-w-3xl mx-auto mb-16 text-center">
              <span
              className="text-[var(--color-secondary-foreground)] text-sm
              font-medium tracking-wider uppercase animate-fade-in">
              MY ACHIEVEMENTS
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold
                mt-4 mb-6 animate-fade-in animation-delay-100
                text-[var(--color-secondary-foreground)] text-center">
                My achievements and <span className="font-serif italic font-normal text-white">repository positions.</span>
              </h2>
              <p 
                className="text-[var(--color-muted-foreground)] text-center
                 animate-fade-in animation-delay-200">
                 Active hackathon participant with notable achievements including advancing to the
                 top 1800 teams in the Myntra Hackathon (2024) and reaching the top 105 teams in
                 the Canara Suraksha Hackathon (2025).

              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
                <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
            
                 {/* Experience Items */}
                 <div className="space-y-12"></div>
                   {experiences.map((exp, idx) => (
                    <div key={idx} className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                    style={{ animationDelay: `${(idx+1) * 150}ms`}}
                    >

                        {/*  Timeline Dot */}
                      <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-[var(--color-primary)] rounded-full -translate-x-1/2 ring-4 ring-[var(--color-background)] z-10"></div>

                         {/* Content */}
                         <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                            <div
                              className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50  transition-all duration-500`}>
                                <span className="text-sm text-[var(--color-primary)] font-medium">{exp.period}</span>
                                <h3 className="text-xl font-semibold mt-2">{exp.title}</h3>
                                <p className="text-sm text-[var(--color-muted-foreground)] mt-4">{exp.description}</p>

                                {/* Image */}
                                {exp.image && (
                                <div className="relative overflow-hidden aspect-video mt-4 rounded-xl ">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                                )}

                                
                           </div>  
                         </div>

                    </div>
                   ))}
            </div>
        </div>
    </section>
    );
}