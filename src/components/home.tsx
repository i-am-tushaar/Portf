import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "./ThemeToggle";
import ProjectCard from "./ProjectCard";
import SkillsCard from "./SkillsCard";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Home = () => {
  const [activeSection, setActiveSection] = useState("all");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="font-semibold">
            <a href="#" className="text-lg">
              Tushar Choudhary | Portfolio
            </a>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#" className="transition-colors hover:text-foreground/80">
              Home
            </a>
            <a
              href="#about"
              className="transition-colors hover:text-foreground/80"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              About
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-foreground/80"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
            >
              Projects
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-foreground/80"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
            >
              Contact
            </a>
          </nav>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="py-12 md:py-24 text-center">
          <div className="mx-auto mb-8">
            <div className="relative mx-auto h-32 w-32 md:h-48 md:w-48 overflow-hidden rounded-full border-4 border-primary/20">
              <img
                src="/Port/profile-pic.png"
                alt="Tushar Choudhary"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm Tushar Choudhary
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            AI Engineer | 5+ yrs ML & MLOps | Deep Learning | GenAI | AI Agents
            | Agentic AI | End-to-End LLMOps
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => scrollToSection("contact")}>
              Get In Touch
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 bg-muted/30 rounded-xl p-8">
          <div className="flex items-center justify-center mb-8">
            <div className="h-1 w-1 rounded-full bg-primary mr-2"></div>
            <h2 className="text-sm font-medium">About Me</h2>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Crafting AI Solutions & Intelligent Systems
          </h2>

          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            I am an AI Engineer passionate about building intelligent, scalable,
            and production-ready AI/ML solutions. With over 5 years of
            experience in ML, MLOps, Deep Learning, and Generative AI, I
            specialize in designing agentic AI workflows, deploying end-to-end
            LLMOps pipelines, and creating real-world AI products that deliver
            impact.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillsCard
              icon="user"
              title="Background"
              description="As an AI Engineer with 5+ years of experience, I specialize in developing cutting-edge AI/ML solutions and GenAI innovations. My expertise spans machine learning, deep learning, and building scalable AI systems that drive business value."
            />

            <SkillsCard
              icon="brain"
              title="AI & Machine Learning"
              skills={[
                "Deep Learning",
                "Generative AI",
                "LLM Fine-Tuning",
                "Neural Networks",
                "Reinforcement Learning",
                "Casual Inference",
                "Vector Embeddings",
              ]}
            />

            <SkillsCard
              icon="cloud"
              title="MLOps & Cloud"
              skills={[
                "AWS SageMaker",
                "Docker/Kubernetes",
                "CI/CD",
                "MLflow",
                "Vector Databases",
                "GPU Acceleration",
                "Cloud Deployment",
              ]}
            />

            <SkillsCard
              icon="bot"
              title="AI Agents & Automation"
              skills={[
                "LangChain",
                "LangGraph",
                "Multi-Agent Systems",
                "Agentic AI",
                "Autonomous Agents",
                "Prompt Engineering",
                "Tool Integration",
              ]}
            />

            <SkillsCard
              icon="code"
              title="Programming"
              skills={[
                "Python",
                "TensorFlow",
                "PyTorch",
                "JAX",
                "TypeScript",
                "FastAPI",
                "Pandas",
                "NumPy",
                "Scikit-Learn",
              ]}
            />

            <SkillsCard
              icon="workflow"
              title="End-to-End LLMOps"
              skills={[
                "Data Pipelines",
                "Model Deployment",
                "Monitoring",
                "Scaling",
                "Evaluation",
                "Fine-tuning",
                "RAG Systems",
                "Inference Optimization",
              ]}
            />
          </div>

          <div className="mt-12 text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                window.open(
                  "https://linkedin.com/in/tushar-choudhary",
                  "_blank",
                )
              }
            >
              Learn More About Me
            </Button>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Featured Projects
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            A selection of my recent AI/ML and Agentic AI work
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              variant={activeSection === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection("all")}
            >
              All
            </Button>
            <Button
              variant={activeSection === "ai-agents" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection("ai-agents")}
            >
              AI Agents
            </Button>
            <Button
              variant={activeSection === "mlops" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection("mlops")}
            >
              MLOps
            </Button>
            <Button
              variant={activeSection === "genai" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection("genai")}
            >
              Generative AI
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              title="Gemstone Price Prediction"
              description="Machine learning model for predicting gemstone prices based on various features like carat, cut, color, and clarity. Uses advanced regression techniques and feature engineering for accurate price estimation."
              image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
              tags={[
                "Machine Learning",
                "Regression",
                "Feature Engineering",
                "Python",
                "Scikit-Learn",
                "Docker",
              ]}
              githubUrl="https://github.com"
              demoUrl="#"
              category="mlops"
            />

            <ProjectCard
              title="End-to-End MLOps Pipeline"
              description="Real-time AI/ML content aggregator and discovery platform. Automatically finds cutting-edge research papers, repositories, tutorials, and discussions about artificial intelligence, machine learning, and LLMs."
              image="https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80"
              tags={[
                "Machine Learning",
                "Regression",
                "Feature Engineering",
                "Python",
                "Scikit-Learn",
                "Docker",
              ]}
              githubUrl="https://github.com"
              category="mlops"
            />

            <ProjectCard
              title="Generative AI Chatbot"
              description="Intelligent chatbot powered by fine-tuned LLMs that can understand context, answer questions, and provide personalized recommendations based on user interactions."
              image="https://images.unsplash.com/photo-1677442135136-760c813770c8?w=800&q=80"
              tags={["LLM", "RAG", "Vector DB", "FastAPI", "React"]}
              githubUrl="https://github.com"
              demoUrl="#"
              category="genai"
            />

            <ProjectCard
              title="Resume Analyzer with LangGraph"
              description="AI-powered resume analysis tool that extracts key information, identifies skills, and provides personalized feedback for job seekers."
              image="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80"
              tags={["LangGraph", "NLP", "FastAPI", "React", "Vector Search"]}
              githubUrl="https://github.com"
              category="ai-agents"
            />

            <ProjectCard
              title="Cloud-Scale ML Deployment"
              description="Scalable machine learning infrastructure deployed on AWS with auto-scaling capabilities, monitoring, and cost optimization for high-throughput prediction services."
              image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
              tags={["AWS", "Kubernetes", "Terraform", "MLflow", "Monitoring"]}
              githubUrl="https://github.com"
              demoUrl="#"
              category="mlops"
            />

            <ProjectCard
              title="Text-to-Image Generation"
              description="Fine-tuned diffusion model for generating high-quality images from text descriptions with custom style transfer capabilities."
              image="https://images.unsplash.com/photo-1659511167128-304d6d5f4355?w=800&q=80"
              tags={[
                "Diffusion Models",
                "PyTorch",
                "CUDA",
                "HuggingFace",
                "React",
              ]}
              githubUrl="https://github.com"
              demoUrl="#"
              category="genai"
            />
          </div>

          <div className="mt-12 text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                window.open("https://github.com/tushar-choudhary", "_blank")
              }
            >
              View All Projects
            </Button>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 bg-muted/30 rounded-xl p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Courses & Certifications
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Continuous learning and skill development
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open(
                  "https://coursera.org/specializations/advanced-machine-learning",
                  "_blank",
                )
              }
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-award"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">
                  Advanced Machine Learning Specialization
                </h3>
                <p className="text-sm text-muted-foreground mb-4">Coursera</p>
                <Badge variant="outline">2023</Badge>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open(
                  "https://deeplearning.ai/courses/generative-ai-with-llms/",
                  "_blank",
                )
              }
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-award"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">
                  DeepLearning.AI Generative AI
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  DeepLearning.AI
                </p>
                <Badge variant="outline">2023</Badge>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open(
                  "https://aws.amazon.com/training/learn-about/machine-learning/",
                  "_blank",
                )
              }
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-award"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">MLOps with AWS</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  AWS Training
                </p>
                <Badge variant="outline">2022</Badge>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open("https://academy.langchain.com/", "_blank")
              }
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-award"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">AI Agents with LangChain</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  LangChain Academy
                </p>
                <Badge variant="outline">2024</Badge>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Articles & Insights
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Sharing knowledge and experiences in AI/ML
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open("https://blog.langchain.dev/langgraph/", "_blank")
              }
            >
              <div className="h-48 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800&q=80"
                  alt="Article thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">
                  How to Build AI Agents with LangGraph
                </h3>
                <p className="text-muted-foreground mb-4">
                  A comprehensive guide to building intelligent AI agents using
                  LangGraph for complex reasoning tasks.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://blog.langchain.dev/langgraph/",
                      "_blank",
                    );
                  }}
                >
                  Read More
                </Button>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open("https://mlops.community/scaling-llmops/", "_blank")
              }
            >
              <div className="h-48 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
                  alt="Article thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">
                  Scaling LLMOps Pipelines in Production
                </h3>
                <p className="text-muted-foreground mb-4">
                  Best practices and strategies for deploying and scaling large
                  language models in production environments.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://mlops.community/scaling-llmops/",
                      "_blank",
                    );
                  }}
                >
                  Read More
                </Button>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open(
                  "https://www.anthropic.com/research/agentic-ai",
                  "_blank",
                )
              }
            >
              <div className="h-48 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1677442135145-6bf26e7c2ea6?w=800&q=80"
                  alt="Article thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">
                  The Future of Agentic AI Systems
                </h3>
                <p className="text-muted-foreground mb-4">
                  Exploring the potential and challenges of autonomous AI agents
                  and their impact on various industries.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://www.anthropic.com/research/agentic-ai",
                      "_blank",
                    );
                  }}
                >
                  Read More
                </Button>
              </CardContent>
            </Card>

            <Card
              className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() =>
                window.open(
                  "https://www.pinecone.io/learn/retrieval-augmented-generation/",
                  "_blank",
                )
              }
            >
              <div className="h-48 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
                  alt="Article thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">
                  Optimizing RAG Systems for Enterprise Use
                </h3>
                <p className="text-muted-foreground mb-4">
                  Techniques and approaches for building efficient and effective
                  retrieval-augmented generation systems for enterprise
                  applications.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://www.pinecone.io/learn/retrieval-augmented-generation/",
                      "_blank",
                    );
                  }}
                >
                  Read More
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      {/* Footer / Contact Section */}
      <footer id="contact" className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">
              Let's build intelligent solutions together
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
          </div>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/tushar-choudhary"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/tushar-choudhary"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="https://twitter.com/tushar_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </a>
            <a
              href="mailto:tushar.choudhary@example.com"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Mail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </a>
          </div>

          <Separator className="mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground mb-4 md:mb-0">
              © {new Date().getFullYear()} Tushar Choudhary. All rights
              reserved.
            </p>
            <nav className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
