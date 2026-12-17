import type { CSSProperties } from "react";
import userData from "@/config/userData";
import ExperienceCard from "@/components/ui/experience-card";
import { PanelTitle } from "@/components/layout-primitives";

const Experience = () => {
  const { experience } = userData;

  return (
    <div>
      <div className="p-4 max-w-screen-xl w-full mx-auto space-y-4">
        <div className="animate-enter">
          <PanelTitle>Experience</PanelTitle>
        </div>
        <div className="enter-list group/experience flex flex-col justify-center gap4" style={{ "--list-offset": 1 } as CSSProperties}>
          {experience.map((exp, index) => (
            <ExperienceCard
              key={index}
              id={exp.id}
              role={exp.role}
              companyName={exp.company}
              startDate={exp.startDate}
              endDate={exp.endDate}
              link={exp.link}
              description={exp.description}
              isFirst={index === 0}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;