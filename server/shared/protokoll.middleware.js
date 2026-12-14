// Schreibt jede beantwortete Anfrage ins Log, z. B. „GET /haushalte 200 (12 ms)“.
// Bewusst ohne Header, denn die enthalten die Zugangsdaten.
export function protokolliereAnfragen(req, res, next) {
    const beginn = performance.now()
    res.on('finish', () => {
        const dauer = Math.round(performance.now() - beginn)
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} (${dauer} ms)`)
    })
    next()
}