import { PROJECTS } from "../assets/projects/PROJECTS";
import SectionTitle from "../components/SectionTitle";
import ProjectItem from "../components/ProjectItem";

function Projects() {
  return (
    <div className="flex my-30 md:my-80 justify-between px-4 md:px-10 lg:px-20 items-center">
      <section className="flex flex-col items-center ">
        <SectionTitle title="My Projects" line="-bottom-2.5 w-50" />
        <main>
          <ul className=" grid grid-cols-1 sm:grid-cols-2 gap-6 ">
            {PROJECTS.map((project) => (
              <ProjectItem
                key={project.id}
                name={project.name}
                description={project.description}
                image={project.image}
                live={project.live}
                github={project.github}
              />
            ))}
          </ul>
        </main>
      </section>
    </div>
  );
}

export default Projects;
