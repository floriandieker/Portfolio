import { useState } from "react"
import { Mail, Copy, Check } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { legal } from "../data/legal"

const socials = [
    { label: "GitHub", href: legal.socials.github, Icon: SiGithub },
    { label: "LinkedIn", href: legal.socials.linkedin, Icon: FaLinkedin },
]

export default function Contact(){
    const [copied, setCopied] = useState(false)

    async function copyEmail(){
        try {
            await navigator.clipboard.writeText(legal.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    return(
    <section id="contact">
        <h1>Contact</h1>
        <p className="contact-text">
            Got a project in mind or just a question? <br />
            Feel free to send me an email.
        </p>

        <a className="contact-button" href={`mailto:${legal.email}`}>
            <Mail aria-hidden="true" />
            <span>Send me an email</span>
        </a>

        <div className="contact-email">
            <span>{legal.email}</span>
            <button type="button" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                <span>{copied ? "Copied" : "Copy"}</span>
            </button>
        </div>

        <ul className="contact-socials">
            {socials.filter((s) => s.href).map(({ label, href, Icon }) => (
                <li key={label}>
                    <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                    </a>
                </li>
            ))}
        </ul>
    </section>
    )
}
