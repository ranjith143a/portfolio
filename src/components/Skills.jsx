import { Database, Layout, Server, Code, Terminal, Globe } from "lucide-react";

const skills = [
  { name: "Java", icon: <Terminal className="w-6 h-6" />, level: 90 },
  { name: "React", icon: <Layout className="w-6 h-6" />, level: 85 },
  { name: "MongoDB", icon: <Database className="w-6 h-6" />, level: 80 },
  { name: "SQL", icon: <Server className="w-6 h-6" />, level: 85 },
  { name: "Web Dev", icon: <Globe className="w-6 h-6" />, level: 95 },
  { name: "JavaScript", icon: <Code className="w-6 h-6" />, level: 88 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Technical <span className="text-gradient">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="glass-card p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                {skill.icon}
                <span className="text-white font-bold">{skill.level}%</span>
              </div>

              <h3 className="text-white font-bold mb-2">{skill.name}</h3>

              <div className="h-2 bg-white/10 rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
