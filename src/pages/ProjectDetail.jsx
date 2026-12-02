import { useParams } from "react-router-dom"
import { projects } from "../data/projects"
import NotFound from "./NotFound";
import { SiGithub } from "react-icons/si";

export default function ProjectDetail(){
    const {slug} = useParams();
    const project = projects.find((project) => p.slug === slug)

    if (!project) {
        return <NotFound message="This project doesn't exist."/>
    }
    return(
        <main>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <div className="git">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <SiGithub aria-hidden="true" />
                    <span> GitHub </span>
                </a>
            </div>
        </main>
    )
}