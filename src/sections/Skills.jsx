import { skills } from "../data/skills"
import ToolList from "../components/ToolList"

export default function Skills(){
    return(
    <section id="skills">
        <h1>Skills</h1>
        <div className="skills-grid">
            {skills.map((group) => (
                <div className="skill-card" key={group.category}>
                    <ToolList items={group.items} direction="column">{group.category}</ToolList>
                </div>
            ))}
        </div>
    </section>
    )
}
