import { Link } from "react-router-dom"
import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { legal } from "../data/legal"

const socials = [
    { label: "GitHub", href: legal.socials.github, Icon: SiGithub },
    { label: "LinkedIn", href: legal.socials.linkedin, Icon: FaLinkedin },
]

export default function Footer(){
    const year = new Date().getFullYear()

    return(
        <footer className="footer-style">
            <p className="footer-copyright">© {year} {legal.name}</p>

            <p className="footer-built">
                Built with{" "}
                <a href={legal.repoUrl} target="_blank" rel="noopener noreferrer">
                    Vite + React
                </a>
            </p>

            <ul className="footer-legal">
                <li><Link to="/impressum">Impressum</Link></li>
                <li><Link to="/datenschutz">Datenschutz</Link></li>
            </ul>

            <ul className="footer-socials">
                {socials.filter((s) => s.href).map(({ label, href, Icon }) => (
                    <li key={label}>
                        <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                            <Icon size={20} aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </footer>
    )
}
