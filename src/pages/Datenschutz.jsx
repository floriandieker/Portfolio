import { legal } from "../data/legal"

export default function Datenschutz(){
    return(
        <section className="legal-page">
            <h1>Datenschutzerklärung</h1>

            <h2>1. Verantwortlicher</h2>
            <p>
                {legal.name}<br />
                {legal.street}<br />
                {legal.city}<br />
                E-Mail: <a href={`mailto:${legal.email}`}>{legal.email}</a>
            </p>

            <h2>2. Überblick</h2>
            <p>
                Diese Website ist ein persönliches Portfolio. Sie verwendet keine Cookies, keine
                Analyse- oder Tracking-Tools und keine Kontaktformulare. Personenbezogene Daten werden
                nur in dem Umfang verarbeitet, der für den technischen Betrieb der Seite nötig ist.
            </p>

            <h2>3. Hosting und Server-Logfiles</h2>
            <p>
                Diese Website wird bei folgendem Anbieter gehostet:<br />
                {legal.hosting.name}<br />
                {legal.hosting.address}
            </p>
            <p>
                Beim Aufruf der Seite speichert der Hosting-Anbieter automatisch Informationen, die Ihr
                Browser übermittelt (Server-Logfiles). Dazu gehören:
            </p>
            <ul>
                <li>IP-Adresse</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>aufgerufene Seite</li>
                <li>Browsertyp und -version, Betriebssystem</li>
                <li>Referrer-URL (die zuvor besuchte Seite)</li>
            </ul>
            <p>
                Diese Daten sind nötig, um die Website sicher und stabil auszuliefern. Rechtsgrundlage
                ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt im sicheren und
                fehlerfreien Betrieb der Website.
                {legal.hosting.privacyUrl && (
                    <> Weitere Informationen finden Sie in der{" "}
                    <a href={legal.hosting.privacyUrl} target="_blank" rel="noopener noreferrer">
                        Datenschutzerklärung des Anbieters
                    </a>.</>
                )}
            </p>

            <h2>4. Schriftarten</h2>
            <p>
                Die verwendeten Schriftarten sind lokal in diese Website eingebunden. Beim Aufruf der
                Seite wird keine Verbindung zu Servern Dritter (z. B. Google Fonts) hergestellt.
            </p>

            <h2>5. Kontakt per E-Mail</h2>
            <p>
                Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (E-Mail-Adresse,
                Inhalt der Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6
                Abs. 1 lit. b DSGVO, sofern die Anfrage auf einen Vertrag abzielt, ansonsten Art. 6
                Abs. 1 lit. f DSGVO. Die Daten werden gelöscht, sobald die Anfrage erledigt ist und
                keine gesetzlichen Aufbewahrungspflichten bestehen.
            </p>

            <h2>6. Links zu externen Seiten</h2>
            <p>
                Diese Website enthält Links zu externen Diensten wie GitHub oder LinkedIn. Daten werden
                an diese Anbieter erst übertragen, wenn Sie einen Link anklicken. Ab dann gilt die
                Datenschutzerklärung des jeweiligen Anbieters.
            </p>

            <h2>7. Ihre Rechte</h2>
            <p>Sie haben jederzeit das Recht auf:</p>
            <ul>
                <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
                <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
                <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
                <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            </ul>
            <p>
                Wenden Sie sich dafür einfach per E-Mail an mich. Außerdem können Sie sich bei einer
                Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Landesbeauftragten für den
                Datenschutz Niedersachsen.
            </p>
        </section>
    )
}
