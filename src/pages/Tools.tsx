import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Star, Eye, GitFork } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const Tools = () => {
  const projects = [
    {
      title: "React DevTools Extension",
      description: "A comprehensive browser extension for debugging React applications with advanced state inspection and performance monitoring.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop",
      technologies: ["React", "TypeScript", "Chrome API", "Webpack"],
      stars: 2400,
      forks: 340,
      watchers: 180,
      liveUrl: "https://chrome.google.com/webstore",
      githubUrl: "https://github.com/example/react-devtools",
      category: "Development Tools"
    },
    {
      title: "API Mock Server",
      description: "A lightweight, configurable mock server for rapid API prototyping and testing. Supports REST and GraphQL endpoints.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
      technologies: ["Node.js", "Express", "GraphQL", "Docker"],
      stars: 1800,
      forks: 290,
      watchers: 120,
      liveUrl: "https://api-mock-server.demo.com",
      githubUrl: "https://github.com/example/api-mock",
      category: "Backend Tools"
    },
    {
      title: "CSS Grid Generator",
      description: "Visual tool for generating CSS Grid layouts with drag-and-drop interface and real-time code preview.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
      technologies: ["Vue.js", "CSS Grid", "Canvas API", "Sass"],
      stars: 3200,
      forks: 450,
      watchers: 240,
      liveUrl: "https://css-grid-generator.app",
      githubUrl: "https://github.com/example/css-grid-gen",
      category: "Frontend Tools"
    },
    {
      title: "Performance Monitor",
      description: "Real-time web performance monitoring dashboard with Core Web Vitals tracking and optimization suggestions.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      technologies: ["React", "D3.js", "Node.js", "MongoDB"],
      stars: 1650,
      forks: 210,
      watchers: 95,
      liveUrl: "https://perf-monitor.demo.com",
      githubUrl: "https://github.com/example/perf-monitor",
      category: "Analytics"
    },
    {
      title: "Code Snippet Manager",
      description: "Personal code snippet manager with syntax highlighting, tagging, and team sharing capabilities.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
      technologies: ["Electron", "React", "SQLite", "Monaco Editor"],
      stars: 920,
      forks: 140,
      watchers: 75,
      liveUrl: "https://snippet-manager.app",
      githubUrl: "https://github.com/example/snippet-manager",
      category: "Productivity"
    },
    {
      title: "CLI Deployment Tool",
      description: "Command-line tool for automated deployment workflows with support for multiple cloud providers.",
      image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&h=250&fit=crop",
      technologies: ["Go", "AWS SDK", "Docker", "GitHub Actions"],
      stars: 1400,
      forks: 180,
      watchers: 85,
      liveUrl: "https://deploy-cli.docs.com",
      githubUrl: "https://github.com/example/deploy-cli",
      category: "DevOps"
    }
  ];

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 animate-slide-up">Tools & Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            A collection of tools and projects I've built to solve real-world problems
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-smooth"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-glow transition-smooth animate-slide-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} />
                      <span>{project.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork size={12} />
                      <span>{project.forks}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye size={12} />
                      <span>{project.watchers}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} className="mr-1" />
                      Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faGithub} style={{ width: 14, height: 14 }} />
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold mb-8 animate-slide-up">Open Source Contributions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Projects Created" },
              { number: "15k+", label: "GitHub Stars" },
              { number: "200+", label: "Contributors" },
              { number: "30k+", label: "Downloads" }
            ].map((stat, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;