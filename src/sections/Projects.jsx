import { projects } from "../data/projects"
import ToolList from "../components/ToolList"
import { SiGithub } from "react-icons/si";
import { SquareArrowUpRightExit } from "lucide-react";

export default function Projects(){
    return(
    <section id="my-projects">
        <h1 className="project-title">My Projects</h1>
        <div className="project-grid">
            {projects.map((project) => (
                <div className="project-card" key={project.slug}>
                    <img src={project.image} alt={`Screenshot of ${project.title}`} />
                    <div className="project-card-details-container">
                        <div className="project-header">
                            <div className="project-icon-home">
                                <img src={project.icon} alt={project.title}/>
                            </div>
                            <h2>{project.title}</h2>
                        </div>
                        <div className="project-card-details">
                            <p>{project.short}</p>
                            <div className="project-createt-with-container">
                                <ToolList items={project.design}>Designed with:</ToolList>
                                <ToolList items={project.stack} direction="grid">Built with:</ToolList>
                                {project.codeNote ? (
                                <p className="project-status project-status-note">{project.codeNote}</p>
                                ) : (!project.github || !project.liveLink) && (
                                <p className="project-status">Work in Progress...</p>
                                )}
                            </div>
                                <div className="project-links-container">
                                    {project.github ? (
                                    <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">
                                        <SiGithub aria-hidden="true" />
                                        <span>GitHub</span>
                                    </a>
                                    ) : (
                                    <span className="project-link project-link-disabled" aria-disabled="true">
                                        <SiGithub aria-hidden="true" />
                                        <span>GitHub</span>
                                    </span>
                                    )}
                                    {project.liveLink ? (
                                    <a className="project-link" href={project.liveLink} target="_blank" rel="noopener noreferrer">
                                        <SquareArrowUpRightExit size={16} aria-hidden="true" />
                                        <span>{project.released === "yes" ? "Visit Website" : "Live Demo"}</span>
                                    </a>
                                    ) : (
                                    <span className="project-link project-link-disabled" aria-disabled="true">
                                        <SquareArrowUpRightExit size={16} aria-hidden="true" />
                                        <span>{project.released === "yes" ? "Visit Website" : "Live Demo"}</span>
                                    </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
            ))}
        </div>
    </section>
    )
}
