import './Platzhalterseite.css'

export function Platzhalterseite({ titel }) {
    return (
        <>
            <h1 className="seitentitel">{titel}</h1>
            <p className="platzhalterseite__hinweis">Diese Seite folgt.</p>
        </>
    )
}