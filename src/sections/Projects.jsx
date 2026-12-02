import { Link } from "react-router-dom"
import { projects } from "../data/projects"
import { stackIcons } from "../data/stackIcons"
export default function Projects(){
    return(
    <section id="my-projects">
        <h1 className="project-titel">My Projects</h1>
        <div className="project-grid">
            {projects.map((project) => (
                <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="project-card">
                    <div>
                        <img src={project.image} alt={`screenshot of ${project.title}`} />
                        <h2>{project.title}</h2>
                        <p>{project.short}</p>
                        <ul className="project-list">
                        {project.stack.map((stackIcon) =>{
                            const Icon = stackIcons[stackIcon]
                            return(
                            <li key = {stackIcon}>
                                <div>
                                {Icon && <Icon aria-hidden="true" />}
                                </div>
                                <span>{stackIcon}</span>
                            </li>
                            )
                        })}
                        </ul>
                    </div>
                </Link>
            ))}
        </div>
    </section>
    )
}