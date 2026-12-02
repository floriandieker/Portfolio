import { stackIcons } from "../data/stackIcons"

export default function ToolList({ items, children, direction = "row" }){
    if (!items || items.length === 0) return null

    return(
        <div className={`tool-list tool-list-${direction}`}>
            <h3>{children}</h3>
            <ul className="project-list">
                {items.map((item) => {
                    const Icon = stackIcons[item]
                    return(
                    <li key={item}>
                        <div>
                            {Icon && <Icon aria-hidden="true" />}
                        </div>
                        <span>{item}</span>
                    </li>
                    )
                })}
            </ul>
        </div>
    )
}
