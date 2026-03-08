import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-primary/20 mt-32">
      <div className="container mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

          {/* Name + Role */}
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-primary)]">
              Sanya Asrani
            </h3>

            <p className="text-[var(--color-muted-foreground)] mt-2">
              IT Engineer | MERN Stack Developer
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-8 text-[var(--color-muted-foreground)]">
            <a href="#" className="hover:text-[var(--color-primary)] transition">
              Home
            </a>

            <a href="#about" className="hover:text-[var(--color-primary)] transition">
              About
            </a>

            <a href="#projects" className="hover:text-[var(--color-primary)] transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-[var(--color-primary)] transition">
              Contact
            </a>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-8">

          <a
            href="https://github.com/sanyaasrani"
            target="_blank"
            className="p-3 rounded-full border border-primary/20 hover:bg-[var(--color-primary)]/10 transition"
          >
            <Github className="w-5 h-5 text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)]" />
          </a>

          <a
            href="https://linkedin.com/in/sanya-asrani-5b7416292/"
            target="_blank"
            className="p-3 rounded-full border border-primary/20 hover:bg-[var(--color-primary)]/10 transition"
          >
            <Linkedin className="w-5 h-5 text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)]" />
          </a>

        </div>

        {/* Bottom */}
        <div className="border-t border-primary/20 mt-8 pt-6 text-center text-sm text-[var(--color-muted-foreground)]">
          © 2026 Sanya Asrani. Built with ReactJS & ❤️
        </div>

      </div>
    </footer>
  );
};