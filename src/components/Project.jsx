import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Hospital Management System",
    description:
      "A comprehensive solution for managing hospital operations including patient records, appointments, and staff management.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio showcasing my skills and projects, built with modern web technologies and smooth animations.",
    tags: ["React", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    github: "#",
    demo: "#",
  },
  {
    title: "E-Commerce Dashboard",
    description:
      "Analytics dashboard for online stores tracking sales, inventory, and customer metrics in real-time.",
    tags: ["React", "Recharts", "SQL"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    github: "#",
    demo: "#",
  },
];

export default function Project() {
  return (
    <section id="projects" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each one was a unique
            challenge that helped me grow.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-2 py-1 rounded-md bg-white/5 text-accent border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm line-clamp-3">
                  {project.description}
                </p>

                {/* Links */}
                <div className="pt-4 flex items-center gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
