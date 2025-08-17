import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Download, MapPin, Mail, Phone, ExternalLink, Code2, Database, Cloud, GitBranch, Building, Calendar, MapPinned, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin, faMedium } from '@fortawesome/free-brands-svg-icons'

const About = () => {
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      toast.success(`${fieldName} copied to clipboard!`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const skillRoadmaps = [
    {
      category: "Backend Development",
      icon: Database,
      color: "bg-blue-200/20 border-blue-500/30",
      skills: [
        {
          name: "Python",
          level: 95,
          description: "Expert in building scalable backend services with Python, including extensive experience with various frameworks and data processing libraries.",
          topics: ["Django", "FastAPI", "Flask", "Pandas", "SQLAlchemy ORM"]
        },
        {
          name: "Golang",
          level: 70,
          description: "Proficient in developing high-performance backend services with Go, including concurrent programming and microservices architecture implementation.",
          topics: ["Gin Framework", "Goroutines", "Channels", "gRPC", "Microservices"]
        },
        {
          name: "Database Design",
          level: 85,
          description: "Expert in both SQL and NoSQL database design, with extensive experience in query optimization, data modeling, and architecture design.",
          topics: ["PostgreSQL", "MongoDB", "MySQL", "Query Optimization", "Data Modeling"]
        },
        {
          name: "Tools & Infrastructure",
          level: 85,
          description: "Proficient in various backend tools and infrastructure solutions, including message queues, authentication services, and storage solutions.",
          topics: ["RabbitMQ", "Vault", "Authelia", "LLDAP", "MinIO", "Serverless"]
        }
      ]
    },
    {
      category: "DevOps & Cloud",
      icon: Cloud,
      color: "bg-blue-500/20 border-blue-500",
      skills: [
        {
          name: "Docker",
          level: 90,
          description: "Expert in containerization technology with Docker, including efficient Dockerfiles, multi-stage builds, and container orchestration.",
          topics: ["Containerization", "Dockerfile", "Multi-stage Builds", "Docker Compose", "Container Security"]
        },
        {
          name: "AWS",
          level: 90,
          description: "Proficient in AWS services for deployment, storage, and scalability including compute, networking, and serverless solutions.",
          topics: ["EC2", "Load Balancer", "ECS", "Route53", "S3", "Lambda", "CloudFormation", "IAM"]
        },
        {
          name: "CI/CD",
          level: 85,
          description: "Experienced in continuous integration and deployment pipelines using various tools and automated testing practices.",
          topics: ["GitLab CI", "Terraform", "Drone", "Pipeline Design", "Infrastructure as Code"]
        }
      ]
    },
    {
      category: "Frontend Development",
      icon: Code2,
      color: "bg-blue-200/20 border-blue-500/30",
      skills: [
        {
          name: "HTML/CSS",
          level: 90,
          description: "Expert in semantic HTML5, modern CSS3, Flexbox, Grid, animations, and responsive design. Proficient in CSS preprocessors.",
          topics: ["Semantic HTML", "CSS Grid & Flexbox", "Responsive Design", "CSS Animations", "SASS/SCSS"]
        },
        {
          name: "JavaScript",
          level: 75,
          description: "Advanced JavaScript skills including ES6+, async/await, closures, prototypes, and modern language features with functional programming concepts.",
          topics: ["ES6+ Features", "Async Programming", "DOM Manipulation", "Event Handling", "Functional Programming"]
        },
        {
          name: "React/Next.js",
          level: 70,
          description: "Proficient in React ecosystem including hooks, context, state management, SSR/SSG with Next.js, and performance optimization techniques.",
          topics: ["React Hooks", "State Management", "Next.js SSR/SSG", "Performance Optimization", "Component Libraries"]
        },
        {
          name: "TypeScript",
          level: 60,
          description: "Strong TypeScript skills for type-safe development, including advanced types, generics, and integration with React applications.",
          topics: ["Type System", "Generics", "Utility Types", "Type Guards", "React TypeScript"]
        }
      ]
    }
  ];

  const workExperience = [
    {
      period: "Aug 2024 - NOW",
      title: "DevOps Engineer",
      company: "TSMC - Technology Development Team - DWTD IMC ",
      location: "Hsinchu",
      description: "TBD",
      achievements: [
        "TBD",
      ],
      keyResponsibilities: [],
      technologies: ["Python", "Docker", "Kubernetes", "Airflow", "Conductor"]
    },
    {
      period: "Sep 2021 - Aug 2023",
      title: "WWW Member",
      company: "NYCU CSIT - 國立陽明交通大學 資訊工程學系 資訊中心",
      location: "Hsinchu",
      description: "TBD",
      achievements: [
        "Introduced trace data via OpenTelemetry to enhance application‑level observability, thereby boosting debugging efficiency. (Kubernetes, Grafana)",
        "Served as PM for the Salary System development, planning architecture and business logic, also tracking progress in meetings.",
      ],
      keyResponsibilities: [
        "Served as a Backend Engineer in a team, developing and maintaining official websites and internal service. (Laravel, Vue3, MariaDB)",
        "Served as a TA for System and Network Administration, designing assignments and developing automated grading scripts. (Linux management, Web service setup, etc)",
        "Served as an on-duty TA responsible for handling technical support. (Network issues, Computer classroom, Activating accounts, etc)"
      ],
      technologies: ["OpenTelemetry", "Kubernetes", "Laravel", "Linux"]
    },
    {
      period: "Feb 2021 ‑ Mar 2022",
      title: "AWS Managed Service Provider Intern",
      company: "eCloudvalley",
      location: "Taipei",
      description: "TBD",
      achievements: [
        "Developed the Incident Management System with microservice, which can resolve approximately 70% of CloudWatch alarms",
        "Refactored Wiki System from EC2 to ECS, ensuring workloads are not interrupted when updating.",
        "Held an EKS Workshop to share the technology of EKS and Kubernetes with team members.",
      ],
      keyResponsibilities: [
          "Solely developed internal tools based on requirements, helping the team troubleshoot automatically on behalf of clients.",
          "Wrote technical articles summarizing the features and functionalities of AWS services.",
      ],
      technologies: ["Lambda", "StepFunction", "EventBridge", "CloudWatch", "DynamoDB", "S3", "EventBridge", "IAM", 
        "Terraform", "GitLab-CI", "ECS", "ALB", "VPC"]
    }
  ];

  const education = [
    {
      university: "National Yang Ming Chiao Tung University (NYCU)",
      department: "M.S. Institute of Computer Science and Engineering - 資訊科學與工程研究所 丁組 (系計中)",
      period: "2021 - 2023",
      location: "Hsinchu"
    },
    {
      university: "National Taiwan University of Science and Technology (NTUST)",
      department: "B.S. Department of Computer Science",
      period: "2018 - 2021",
      location: "Taipei"
    }
  ]
  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 animate-slide-up">About Me</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            "Fake It, Until You Make It."
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Personal Info */}
          <div className="lg:col-span-1">
            <Card className="p-6 mb-6 animate-slide-in-left">
              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                  <img src="./static/avatar.png" className="img-style"/>
                </div>
                <h2 className="text-2xl font-bold">Season Wang</h2>
                <p className="text-muted-foreground">DevOps Engineer</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: "0.8s" }}>
                  <Button variant="ghost" size="icon" className="hover:text-primary transition-smooth">
                    <a href="https://github.com/season06" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faGithub} />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-primary transition-smooth">
                    <a href="https://www.linkedin.com/in/season-wang/" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-primary transition-smooth">
                    <a href="https://season-wang.medium.com/" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faMedium} />
                    </a>
                  </Button>
                </div>
                <div 
                  className="flex items-center justify-between gap-3 p-2 hover:bg-accent rounded-lg cursor-pointer group transition-smooth"
                  onClick={() => copyToClipboard("Taipei, TW", "Location")}
                >
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-primary" />
                    <span className="text-sm">Taipei, TW</span>
                  </div>
                  {copiedField === "Location" ? (
                    <Check size={14} className="text-green-500" />
                  ) : (
                    <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                  )}
                </div>
                <div 
                  className="flex items-center justify-between gap-3 p-2 hover:bg-accent rounded-lg cursor-pointer group transition-smooth"
                  onClick={() => copyToClipboard("season.wang.06@gmail.com", "Email")}
                >
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-primary" />
                    <span className="text-sm">season.wang.06@gmail.com</span>
                  </div>
                  {copiedField === "Email" ? (
                    <Check size={14} className="text-green-500" />
                  ) : (
                    <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                  )}
                </div>
              </div>
              <Button
                  className="w-full gradient-primary shadow-glow mb-3"
                  onClick={() => window.open('https://storage.aiseason.net/api/v1/buckets/jerry-bucket/objects/download?prefix=resume%2Fjerry_cv_chinese_.pdf', '_blank')}
              >
                <Download size={16} className="mr-2" />
                Download Resume (Chinese)
              </Button>

              <Button
                  className="w-full gradient-primary shadow-glow"
                  onClick={() => window.open('https://storage.aiseason.net/api/v1/buckets/jerry-bucket/objects/download?prefix=resume%2Fjerry_cv_en.pdf', '_blank')}
              >
                <Download size={16} className="mr-2" />
                Download Resume (English)
              </Button>

            </Card>

            {/* Skills Roadmap */}
            <Card className="p-6 animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-xl font-semibold mb-6">Technical Skills Roadmap</h3>
              <div className="space-y-6">
                {skillRoadmaps.map((roadmap, roadmapIndex) => (
                  <div key={roadmapIndex}>
                    <div className="flex items-center gap-3 mb-4">
                      <roadmap.icon size={20} className="text-primary" />
                      <h4 className="font-medium text-primary">{roadmap.category}</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {roadmap.skills.map((skill, skillIndex) => (
                        <Dialog key={skillIndex}>
                          <DialogTrigger asChild>
                            <Card className={`p-4 cursor-pointer hover:shadow-md transition-all ${roadmap.color}`}>
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-sm">{skill.name}</span>
                                <span className="text-xs text-muted-foreground">{skill.level}%</span>
                              </div>
                              <Progress value={skill.level} className="h-1.5" />
                            </Card>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <roadmap.icon size={20} className="text-primary" />
                                {skill.name}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Proficiency:</span>
                                <Badge variant="secondary">{skill.level}%</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{skill.description}</p>
                              <div>
                                <h5 className="font-medium mb-2 text-sm">Key Topics:</h5>
                                <div className="flex flex-wrap gap-2">
                                  {skill.topics.map((topic, topicIndex) => (
                                    <Badge key={topicIndex} variant="outline" className="text-xs">
                                      {topic}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* About Text */}
            <Card className="p-8 animate-slide-up">
              <h3 className="text-2xl font-semibold mb-6">Professional Summary</h3>
              <div className="prose prose-invert max-w-none space-y-4">
                <p>
                  3+ years of software development experience in Backend fields, Cloud (AWS), and system maintenance.
                  A young and fast learner who has a passion for exploring new technologies. With a good attitude, responsibilities, and ability to cooperate with the team.
                </p>
              </div>
            </Card>

            {/* Work Experience */}
            <Card className="p-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-2xl font-semibold mb-8">Work Experience</h3>
              <div className="space-y-8">
                {workExperience.map((job, index) => (
                  <div key={index} className="relative">
                    {/* Timeline line */}
                    {index < workExperience.length - 1 && (
                      <div className="absolute left-6 top-12 w-px h-64 bg-border" />
                    )}
                    
                    <div className="flex gap-6">
                      {/* Period badge */}
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow">
                          <Building size={20} />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 pb-8">
                        <Dialog>
                          <DialogTrigger asChild>
                            <div className="cursor-pointer hover:bg-accent p-4 rounded-lg transition-colors">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="text-lg font-semibold">{job.title}</h4>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Calendar size={12} />
                                  <span>{job.period}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <span className="font-medium text-primary">{job.company}</span>
                                <span className="text-muted-foreground">•</span>
                                <div className="flex items-center gap-1">
                                  <MapPinned size={12} />
                                  <span className="text-muted-foreground text-sm">{job.location}</span>
                                </div>
                              </div>
                              <p className="text-muted-foreground text-sm mb-4">{job.description}</p>
                              
                              <div className="flex flex-wrap gap-2">
                                {job.technologies.slice(0, 8).map((tech, techIndex) => (
                                  <Badge key={techIndex} variant="secondary" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                                {job.technologies.length > 8 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{job.technologies.length - 8} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-3">
                                <Building size={20} className="text-primary" />
                                <div>
                                  <div>{job.title}</div>
                                  <div className="text-sm font-normal text-muted-foreground">{job.company} • {job.period}</div>
                                </div>
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-6">
                              <p className="text-muted-foreground">{job.description}</p>

                              {/* Only show if achievements has items */}
                              {job.achievements.length > 0 && (
                                  <div>
                                    <h5 className="font-medium mb-3">Achievements:</h5>
                                    <ul className="space-y-2">
                                      {job.achievements.map((achievement, achievementIndex) => (
                                          <li key={achievementIndex} className="flex items-start gap-2 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                            <span className="text-muted-foreground">{achievement}</span>
                                          </li>
                                      ))}
                                    </ul>
                                  </div>
                              )}

                              {/* Only show if keyResponsibilities has items */}
                              {job.keyResponsibilities.length > 0 && (
                                  <div>
                                    <h5 className="font-medium mb-3">Key Responsibilities:</h5>
                                    <ul className="space-y-2">
                                      {job.keyResponsibilities.map((keyResp, keyRespIndex) => (
                                          <li key={keyRespIndex} className="flex items-start gap-2 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                            <span className="text-muted-foreground">{keyResp}</span>
                                          </li>
                                      ))}
                                    </ul>
                                  </div>
                              )}

                              <div>
                                <h5 className="font-medium mb-3">Technologies Used:</h5>
                                <div className="flex flex-wrap gap-2">
                                  {job.technologies.map((tech, techIndex) => (
                                    <Badge key={techIndex} variant="secondary">
                                      {tech}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Education */}
            <Card className="p-8 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <h3 className="text-2xl font-semibold mb-8">Education</h3>
              <div className="space-y-8">
                {education.map((job, index) => (
                  <div key={index} className="relative">
                    {/* Timeline line */}
                    {index < education.length - 1 && (
                      <div className="absolute left-6 top-12 w-px h-64 bg-border" />
                    )}
                    
                    <div className="flex gap-6">
                      {/* Period badge */}
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow">
                          <Building size={20} />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 pb-8">
                        <Dialog>
                          <DialogTrigger asChild>
                            <div className="cursor-pointer hover:bg-accent p-4 rounded-lg transition-colors">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="text-lg font-semibold">{job.university}</h4>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Calendar size={12} />
                                  <span>{job.period}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <span className="font-medium text-primary">{job.department}</span>
                                <span className="text-muted-foreground">•</span>
                                <div className="flex items-center gap-1">
                                  <MapPinned size={12} />
                                  <span className="text-muted-foreground text-sm">{job.location}</span>
                                </div>
                              </div>
                            </div>
                          </DialogTrigger>
                          
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Education & Certifications */}
            {/* <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <h3 className="text-xl font-semibold mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">National Yang Ming Chiao Tung University (NYCU)</h4>
                    <p className="text-muted-foreground text-sm">M.S. Institute of Computer Science and Engineering</p>
                    <p className="text-muted-foreground text-sm">資訊科學與工程研究所 丁組 (系計中)</p>
                    <p className="text-muted-foreground text-sm">2021 - 2023</p>
                  </div>
                </div>
                <div className="text-xl font-semibold mb-4"/>
              </Card>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;