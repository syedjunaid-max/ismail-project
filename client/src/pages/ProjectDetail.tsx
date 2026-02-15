import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Github, Globe, Layers, Code, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data generator for detail view
// In a real app, this would come from an API or comprehensive JSON
const getProjectData = (id: string) => ({
  title: id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
  banner: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
  problem: "Traditional solutions were slow, cumbersome, and lacked real-time synchronization capabilities, leading to team fragmentation and data inconsistencies.",
  objectives: [
    "Create a seamless real-time collaboration experience",
    "Reduce load times by 40%",
    "Implement enterprise-grade security"
  ],
  techStack: ["React 18", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  features: [
    { title: "Real-time Sync", desc: "Instant updates across all connected clients using WebSockets" },
    { title: "Offline Mode", desc: "Full functionality without internet connection using PWA capabilities" },
    { title: "Analytics", desc: "Deep insights into user behavior and system performance" }
  ]
});

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:id");
  const id = params?.id || "unknown";
  const data = getProjectData(id);

  if (!match) return null;

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <Link href="/projects">
          <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">{data.title}</h1>
            <div className="flex gap-4">
              <Button variant="outline">
                <Github className="mr-2 h-4 w-4" /> Repo
              </Button>
              <Button>
                <Globe className="mr-2 h-4 w-4" /> Live Demo
              </Button>
            </div>
          </div>
          
          {/* Banner */}
          <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-xl">
            <img 
              src={data.banner} 
              alt={data.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" /> The Problem
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {data.problem}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" /> Key Features
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {data.features.map((feature, i) => (
                  <div key={i} className="bg-muted/30 p-6 rounded-xl border border-border/50">
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-muted/30 border border-border/50">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.techStack.map(tech => (
                  <Badge key={tech} variant="secondary" className="bg-background">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-muted/30 border border-border/50">
              <h3 className="font-bold mb-4">Project Objectives</h3>
              <ul className="space-y-3">
                {data.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
