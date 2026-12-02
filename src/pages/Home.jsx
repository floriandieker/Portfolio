import Hero from "../sections/Hero"
import Projects from "../sections/Projects"
import About from "../sections/About"
import Skills from "../sections/Skills"
import Contact from "../sections/Contact"

export default function Home(){
    return(
        <>
            <Hero />
            <Projects />
            <section id="about">
                <About />
            </section>
            <section id="skills">
                <Skills />
            </section>
            <section id="contact">
                <Contact />
            </section>
        </>
    )
}