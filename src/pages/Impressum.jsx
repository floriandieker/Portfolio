import { legal } from "../data/legal"

export default function Impressum(){
    return(
        <section className="legal-page">
            <h1>Impressum</h1>

            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
                {legal.name}<br />
                {legal.street}<br />
                {legal.city}<br />
                {legal.country}
            </p>

            <h2>Kontakt</h2>
            <p>
                E-Mail: <a href={`mailto:${legal.email}`}>{legal.email}</a>
            </p>

            <h2>Haftung für Inhalte</h2>
            <p>
                Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
                Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen.
            </p>

            <h2>Haftung für Links</h2>
            <p>
                Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
                Einfluss habe. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber
                der Seiten verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße
                erkennbar. Sollte mir eine Rechtsverletzung bekannt werden, entferne ich den Link umgehend.
            </p>

            <h2>Urheberrecht</h2>
            <p>
                Die von mir erstellten Inhalte und Werke auf dieser Seite unterliegen dem deutschen
                Urheberrecht. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des
                Urheberrechts bedürfen meiner schriftlichen Zustimmung.
            </p>
        </section>
    )
}
