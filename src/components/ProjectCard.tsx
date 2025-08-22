import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  category?: string;
}

const ProjectCard = ({
  title = "AI Project",
  description = "A cutting-edge AI solution that leverages machine learning and deep neural networks to solve complex problems.",
  imageSrc = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  tags = ["Python", "TensorFlow", "AWS", "MLOps"],
  featured = false,
  githubUrl,
  demoUrl,
  category = "Featured Project",
}: ProjectCardProps) => {
  return (
    <Card className="overflow-hidden border bg-background transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {featured && (
          <div className="absolute top-3 right-3">
            <Badge
              variant="secondary"
              className="bg-primary/90 text-primary-foreground"
            >
              Featured
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="p-4 pb-2">
        <div className="text-xs text-muted-foreground mb-1">{category}</div>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 pt-0 flex-grow">
        <div className="flex flex-wrap gap-1 mt-2">
          {tags.map((tag, index) => (
            <Badge
              key={index}
              variant="outline"
              className="text-xs bg-muted/50"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        {githubUrl && (
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1"
            asChild
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </Button>
        )}
        {demoUrl && (
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1"
            asChild
          >
            <a href={demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
