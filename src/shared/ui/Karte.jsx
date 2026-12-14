import './Karte.css'

export function Karte({ titel, className = '', children }) {
    return (
        <section className={`karte ${className}`.trim()}>
            <h2 className="karte__titel">{titel}</h2>
            {children}
        </section>
    )
}