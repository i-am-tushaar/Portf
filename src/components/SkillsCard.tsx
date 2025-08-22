import React from "react";
import { cn } from "@/lib/utils";

interface Skill {
  name: string;
  className?: string;
}

interface SkillsCardProps {
  icon?: React.ReactNode;
  title: string;
  skills: Skill[];
  className?: string;
}

const SkillsCard = ({
  icon,
  title,
  skills = [],
  className,
}: SkillsCardProps) => {
  const handleCardClick = () => {
    // You can customize this to navigate to specific skill pages or external resources
    const searchQuery = encodeURIComponent(`${title} skills`);
    window.open(`https://www.google.com/search?q=${searchQuery}`, "_blank");
  };

  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer hover:-translate-y-1",
        className,
      )}
      onClick={handleCardClick}
    >
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className="text-primary dark:text-primary-foreground">
            {icon}
          </div>
        )}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill, index) => (
          <span
            key={index}
            className={cn(
              "inline-flex items-center rounded-md bg-gray-100 dark:bg-gray-700 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer",
              skill.className,
            )}
            onClick={(e) => {
              e.stopPropagation();
              const searchQuery = encodeURIComponent(`${skill.name} tutorial`);
              window.open(
                `https://www.google.com/search?q=${searchQuery}`,
                "_blank",
              );
            }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsCard;
