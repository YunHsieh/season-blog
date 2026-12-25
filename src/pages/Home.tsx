import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Timeline from "@/components/Timeline";
import AnimatedCounter from "@/components/AnimatedCounter";
import { ChevronDown, Code, Zap, Building } from "lucide-react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin, faMedium } from '@fortawesome/free-brands-svg-icons'

const Home = () => {
  const experiences = [
    {
      year: "2025 - Present",
      fullDate: "Jul 2025",
      title: "Team 1 -> 0",
      company: "Xmine",
      description: "Participated in comprehensive team dissolution process, contributing to the repackaging and transition of all services to overseas colleagues, ensuring smooth knowledge transfer and operational continuity.",
      technologies: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL", "Docker"]
    },
    {
      year: "2024",
      fullDate: "Dec 2024",
      title: "Half Marathon",
      company: "Southern Branch of the National Palace Museum",
      description: "Participated in a marathon for the first time in my life. Results: 128 mins finished",
      technologies: []
    },
    {
      year: "2023",
      fullDate: "Mar 2023",
      title: "Built Vehicle Data Crawler Framework",
      company: "Xmine",
      description: "Developed a comprehensive Vehicle Data Crawler Framework designed to efficiently extract and process automotive information from various online sources. This framework provides a robust, scalable solution for gathering vehicle-related data including specifications, pricing, inventory, and market trends.",
      technologies: []
    },
    {
      year: "2022",
      fullDate: "Dec 2021",
      title: "Launched an e-commerce 小樹購 platform",
      company: "國泰金控",
      description: "URL: https://treebuy.com/ We have successfully launched 小樹購, a modern e-commerce platform built with Python Django framework. This platform provides a comprehensive online shopping experience for users while offering robust management tools for administrators.",
      technologies: ["Python", "AWS", "gitlab-ci", "Django", "Flask", "PostgreSQL", "Docker"]
    },
    {
      year: "2022",
      fullDate: "Nov 2020",
      title: "Developed a vertical e-commerce 快速閃購 platform",
      company: "國泰金控",
      description: "We have successfully launched 小樹購, a modern e-commerce platform built with Python Django framework. This platform provides a comprehensive online shopping experience for users while offering robust management tools for administrators.",
      technologies: ["Python", "AWS", "gitlab-ci", "Django", "Flask", "PostgreSQL", "Docker"]
    },
    {
      year: "2020",
      fullDate: "Mar 2020",
      title: "資料創新應用競賽 ‑ 追光者 Silver Medal",
      company: "台北市電腦公會",
      description: "As the Backend to help team build a data-driven application for the 2020 Data Innovation Competition. I was responsible for the development of the backend API and the data pipeline.",
      technologies: ["Python", "Django", "Docker"]
    },
    {
      year: "2020",
      fullDate: "Feb 2019",
      title: "Released 4G/5G analytics platform",
      company: "NOKIA",
      description: "Building a 4G/5G analytics platform for NOKIA. Designed and implemented a scalable architecture for data ingestion, storage, and analysis. Developed a web application for data visualization and analysis.",
      technologies: ["Python", "Django", "Oracle", "MySQL", "Git"]
    },
    {
      year: "2020",
      fullDate: "Sep 2017",
      title: "Graduated from University",
      company: "Taoyuan",
      description: "",
      technologies: []
    }
  ];

  const stats = [
    { number: 6, suffix: "+", label: "Years Experience" },
    { number: 130, suffix: "+", label: "Leetcode Submissions" },
    { number: 20, suffix: "+", label: "Technologies" },
    { number: 5, suffix: "+", label: "Released Projects" },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow animate-glow">
              <img src="/static/avatar-256.png" alt="Season Wang" className="img-style"/>
            </div>
            <h1 className="text-4xl md:text-6xl font-light mb-6 animate-slide-up">
              Hi, I'm{" "}
              <span className="font-bold text-foreground">
                Season Wang
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              DevOps Engineer & Photographer
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              "The more tools you bring in the table, the more powerful you become"
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.6s" }}>
            <Button asChild variant="outline" size="lg" className="transition-smooth hover:bg-accent">
              <Link to="/about">View My Work</Link>
            </Button>
            <Button asChild size="lg" className="gradient-primary shadow-glow hover:shadow-elegant transition-smooth">
              <Link to="/notes">Read My Notes</Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: "0.8s" }}>
            <Button asChild variant="ghost" size="icon" className="hover:text-primary transition-smooth">
              <a href="https://github.com/season06" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FontAwesomeIcon icon={faGithub} />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="hover:text-primary transition-smooth">
              <a href="https://www.linkedin.com/in/season-wang/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="hover:text-primary transition-smooth">
              <a href="https://season-wang.medium.com/" target="_blank" rel="noopener noreferrer" aria-label="Medium">
                <FontAwesomeIcon icon={faMedium} />
              </a>
            </Button>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown size={24} className="text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-3xl font-bold mb-2">
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* What I Do Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 animate-slide-up">What I Do</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            I specialize in creating robust, scalable solutions across the full technology stack
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Code,
              title: "Backend Development",
              description: "Creating scalable RESTful APIs and web applications using modern technologies."
            },
            {
              icon: Building,
              title: "Infrastructure & DevOps",
              description: "Designing and implementing cloud-native infrastructure and automating deployments with CI/CD pipelines."
            },
            {
              icon: Zap,
              title: "Performance Optimization",
              description: "Optimizing applications for speed, scalability, and exceptional user experience."
            }
          ].map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-glow transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">My Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-slide-up text-sm md:text-base px-4" style={{ animationDelay: "0.2s" }}>
            From junior developer to senior engineer - here's my professional timeline
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-4 md:px-0">
          <Timeline items={experiences} />
        </div>
      </section>
    </div>
  );
};

export default Home;