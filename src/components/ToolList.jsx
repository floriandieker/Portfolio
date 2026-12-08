import { stackIcons, stackColors } from "../data/stackIcons"

export default function ToolList({ items, children, direction = "row" }){
    if (!items || items.length === 0) return null

    return(
        <div className={`tool-list tool-list-${direction}`}>
            <h3>{children}</h3>
            <ul className="tool-items">
                {items.map((item) => {
                    const Icon = stackIcons[item]
                    return(
                    <li key={item} data-tool={item}>
                        <div>
                            {typeof Icon === "string" ? (
                                <img className="tool-icon-img" src={Icon} alt="" aria-hidden="true" />
                            ) : Icon && (
                                <Icon aria-hidden="true" color={stackColors[item]} />
                            )}
                        </div>
                        <span>{item}</span>
                    </li>
                    )
                })}
            </ul>
        </div>
    )
}
