import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { legal } from "../data/legal"

const socials = [
    { label: "GitHub", href: legal.socials.github, Icon: SiGithub },
    { label: "LinkedIn", href: legal.socials.linkedin, Icon: FaLinkedin },
]

export default function Hero(){
    return (
        <section className="hero-section" id="hero">
            <div className="hero-container">
                <div className="hero-profile">
                    <div className="hero-img-container">
                        <img className="hero-img" src="/Me.png" alt="Me" />
                    </div>
                    <ul className="hero-socials">
                    {socials.filter((s) => s.href).map(({ label, href, Icon }) => (
                        <li key={label}>
                             <div className="hero-socials-icon-container">  
                            <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                                    <Icon aria-hidden="true" />
                            </a>
                            </div>
                        </li>
                    ))}
                    </ul>
                </div>
                <div>
                    <p>
                        Hi, I'm Florian. <br />
                        A web designer from Osnabrück <br />
                        and an ambitious martial artist.
                    </p>
                </div>
            </div>
                <div className="hero-button">
                    <a href="/#my-projects">
                        Go to my projects
                    </a>
                </div>
         </section>
    )
}
