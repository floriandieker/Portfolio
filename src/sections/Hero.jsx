export default function Hero(){
    return (
        <section className="hero-section" id="hero">
        <div className="hero-container">
            <div className="hero-img-container">
                <img className="hero-img" src="/Me.png" alt="Me" />
            </div>
        <div>
            <p>
                Hi ich bin Florian. <br />
                Ein Webdesigner aus Osnabrück <br />
                und ambizionierter Kampfsportler.
            </p>
        </div>
        </div>
        <div className="hero-button">
            <a href="/#my-projects"> 
                 Zu meinen Projekten
            </a>
        </div>
         </section>
    )
}