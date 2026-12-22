import { useParams } from "react-router-dom"
import { projects } from "../data/projects"
import NotFound from "./NotFound";
import { SiGithub } from "react-icons/si";

export default function ProjectDetail(){
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug)

    if (!project) {
        return <NotFound message="This project doesn't exist."/>
    }
    return(
        <section>
            <h1>{project.title}</h1>
            <p>{project.description || project.short}</p>
            {project.codeNote && <p className="project-status project-status-note">{project.codeNote}</p>}
            {project.github && (
            <div className="git">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <SiGithub aria-hidden="true" />
                    <span> GitHub </span>
                </a>
            </div>
            )}
        </section>
    )
}
