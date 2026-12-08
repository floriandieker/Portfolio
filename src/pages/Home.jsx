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
            <About />
            <Skills />
            <section id="contact">
                <Contact />
            </section>
        </>
    )
}