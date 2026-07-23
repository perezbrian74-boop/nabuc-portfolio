import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import adapt from "../assets/adapt.png";
import taskrabbitScreenshot from "../assets/taskrabbit-screenshot.png";
import bread from "../assets/bread.png";
import nyla from "../assets/nyla.png";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 flex scroll-mt-24 flex-col gap-8 px-6 py-16 md:px-10 lg:px-[120px]"
    >
      <SectionHeading
        eyebrow="PROJECTS"
        title="Selected Works"
        subhead="A cross section of recent works"
      />

      <div className="flex flex-col gap-8">
        <ProjectCard
          image={adapt}
          eyebrow="NEW YORK LIFE"
          title="Platform modernization and digital transformation"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.42fr_1fr]">
          <ProjectCard
            image={taskrabbitScreenshot}
            eyebrow="TASKRABBIT"
            title="Optimizing operational efficiency"
            aspect="690/560"
          />
          <ProjectCard
            image={bread}
            eyebrow="BREAD FINANCIAL"
            title="Anchoring a direct to consumer strategy"
            aspect="486/560"
          />
        </div>

        <ProjectCard
          image={nyla}
          eyebrow="NEW YORK LIFE"
          title="Streamlining complex workflows"
        />
      </div>
    </section>
  );
}
