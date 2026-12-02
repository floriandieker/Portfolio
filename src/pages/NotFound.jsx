import { Link } from "react-router-dom";

export default function NotFound({ message = "This page doesn't exist"}){
    return(
        <section>
            <h1>404</h1>
            <p>{message}</p>
            <Link to="/">Back to home</Link>
        </section>
    );
}