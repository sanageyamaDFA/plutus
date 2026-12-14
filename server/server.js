import express from 'express'
import cors from 'cors'
import { pruefeAnmeldung } from './middleware/anmeldung.js'
import { haushalteRouter } from './routes/haushalte.js'
import { verbindeDatenbank } from './datenbank.js'
import { konfiguration } from './konfiguration.js'
import { protokolliereAnfragen } from './middleware/protokoll.js'

const app = express()

app.use(protokolliereAnfragen)
app.use(cors({ origin: konfiguration.corsOrigin }))
app.use(express.json())

app.post('/login', pruefeAnmeldung, (req, res) => {
    res.json(req.nutzer)
})
app.use(pruefeAnmeldung)
app.use('/haushalte', haushalteRouter)

// Kein Endpunkt hat gepasst
app.use((req, res) => {
    res.status(404).json({ fehler: 'Endpunkt nicht gefunden.' })
})

app.use((fehler, req, res, _next) => {
    if (fehler.type === 'entity.parse.failed') {
        return res.status(400).json({ fehler: 'Der Anfragekörper ist kein gültiges JSON.' })
    }
    console.error(fehler)
    res.status(500).json({ fehler: 'Interner Serverfehler.' })
})

try {
    await verbindeDatenbank()
    console.log('Mit MongoDB verbunden')
} catch (fehler) {
    console.error('Keine Verbindung zu MongoDB:', fehler.message)
    process.exit(1)
}

app.listen(konfiguration.port, () => {
    console.log(`Server läuft auf Port ${konfiguration.port}, erlaubte Herkunft: ${konfiguration.corsOrigin}`)
})