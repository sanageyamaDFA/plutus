import { useState } from 'react'
import { Mainlayout } from './components/layout/Mainlayout'
import { SEITEN, HAUPTSEITEN } from './navigation/seiten'
import { Platzhalterseite } from './pages/Platzhalterseite'
import { Ausgabedetail } from './pages/Ausgabedetail'
import { Ausgabenliste } from './pages/Ausgabenliste'
import { Startseite } from './pages/Startseite'
import { Einzelseite } from './components/layout/Einzelseite'
import { Ausgabeformular } from './pages/Ausgabeformular'
import { Kategoriedetail } from './pages/Kategoriedetail'
import { Ladefehlerseite } from './pages/Ladefehlerseite'
import { Ladeanzeige } from './components/ui/Ladeanzeige'
import { useHaushaltsdaten } from './hooks/useHaushaltsdaten'
import { LADESTATUS } from './hooks/useServerdaten'
import { findeNachId } from './utils/listen'
import './App.css'
import { Statistikseite } from './pages/Statistikseite'


export function Haushaltsansicht({
    zugang,
    nutzer,
    haushaltId,
    haushalte,
    onHaushaltWechsel,
    zeitraum,
    onZeitraumAenderung,
    onAbmelden,
}) {
    const [verlauf, setVerlauf] = useState([{ seite: SEITEN.UEBERSICHT }])
    const daten = useHaushaltsdaten(zugang, haushaltId)
    const ansicht = verlauf.at(-1)


    function oeffneSeite(seite, details = {}) {
        setVerlauf((bisher) => [...bisher, { seite, ...details }])
        window.scrollTo(0, 0)
    }

    function wechsleHauptseite(seite) {
        setVerlauf([{ seite }])
        window.scrollTo(0, 0)
    }

    function geheZurueck() {
        setVerlauf((bisher) => (bisher.length > 1 ? bisher.slice(0, -1) : bisher))
        window.scrollTo(0, 0)
    }

    async function legeAusgabeAn(werte) {
        await daten.legeAusgabeAn(werte)
        geheZurueck()
    }

    async function aktualisiereAusgabe(ausgabeId, werte) {
        await daten.aktualisiereAusgabe(ausgabeId, werte)
        geheZurueck()
    }

    async function loescheAusgabe(ausgabeId) {
        await daten.loescheAusgabe(ausgabeId)
        geheZurueck()
    }

    function oeffneKategorie(kategorieId) {
        oeffneSeite(SEITEN.KATEGORIEDETAIL, { kategorieId })
    }

    function zeigeSeite() {
        switch (ansicht.seite) {
            case SEITEN.UEBERSICHT:
                return (
                    <Startseite
                        ausgaben={daten.ausgaben}
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        zeitraum={zeitraum}
                        onZeitraumAenderung={onZeitraumAenderung}
                        onAusgabeAuswahl={(ausgabeId) => oeffneSeite(SEITEN.AUSGABEDETAIL, { ausgabeId })}
                        onKategorieAuswahl={oeffneKategorie}
                    />
                )
            case SEITEN.AUSGABEN:
                return <Ausgabenliste
                    ausgaben={daten.ausgaben}
                    kategorien={daten.kategorien}
                    mitglieder={daten.mitglieder}
                    onAusgabeAuswahl={(ausgabeId) => oeffneSeite(SEITEN.AUSGABEDETAIL, { ausgabeId })}
                />

            case SEITEN.AUSGABEDETAIL: {
                const ausgabe = findeNachId(daten.ausgaben, ansicht.ausgabeId)
                if (!ausgabe) {
                    return <Platzhalterseite titel="Ausgabe nicht gefunden" />
                }
                return (
                    <Ausgabedetail
                        ausgabe={ausgabe}
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        onZurueck={geheZurueck}
                        onBearbeiten={() => oeffneSeite(SEITEN.AUSGABE_BEARBEITEN, { ausgabeId: ausgabe.id })}
                        onLoeschen={() => loescheAusgabe(ausgabe.id)}
                    />
                )
            }

            case SEITEN.AUSGABE_NEU: {
                return (
                    <Ausgabeformular
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        aktuellesMitgliedId={nutzer.id}
                        onSpeichern={legeAusgabeAn}
                        onSchliessen={geheZurueck}
                    />
                )
            }

            case SEITEN.AUSGABE_BEARBEITEN: {
                const ausgabe = findeNachId(daten.ausgaben, ansicht.ausgabeId)
                if (!ausgabe) {
                    return <Platzhalterseite titel="Ausgabe nicht gefunden" />
                }
                return (
                    <Ausgabeformular
                        ausgabe={ausgabe}
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        aktuellesMitgliedId={nutzer.id}
                        onSpeichern={(werte) => aktualisiereAusgabe(ausgabe.id, werte)}
                        onSchliessen={geheZurueck}
                    />
                )
            }
            case SEITEN.KATEGORIEDETAIL: {
                const kategorie = findeNachId(daten.kategorien, ansicht.kategorieId)
                if (!kategorie) {
                    return <Platzhalterseite titel="Kategorie nicht gefunden" />
                }
                return (
                    <Kategoriedetail
                        kategorie={kategorie}
                        ausgaben={daten.ausgaben}
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        zeitraum={zeitraum}
                        onZurueck={geheZurueck}
                        onAusgabeAuswahl={(ausgabeId) => oeffneSeite(SEITEN.AUSGABEDETAIL, { ausgabeId })}
                    />
                )
            }

            case SEITEN.STATISTIK:
                return (
                    <Statistikseite
                        ausgaben={daten.ausgaben}
                        mitglieder={daten.mitglieder}
                        zeitraum={zeitraum}
                        onZeitraumAenderung={onZeitraumAenderung}
                    />
                )

            case SEITEN.HAUSHALT:
                return <Platzhalterseite titel="Haushalt" />
            default:
                return <Platzhalterseite titel="Seite nicht gefunden" />
        }
    }


    if (daten.status === LADESTATUS.LAEDT) {
        return (
            <Einzelseite>
                <Ladeanzeige text="Daten werden geladen …" />
            </Einzelseite>
        )
    }

    if (daten.status === LADESTATUS.FEHLER) {
        return (
            <Einzelseite>
                <Ladefehlerseite onErneutVersuchen={daten.ladeErneut} onAbmelden={onAbmelden} />
            </Einzelseite>
        )
    }

    if (!HAUPTSEITEN.includes(ansicht.seite)) {
        return <Einzelseite>{zeigeSeite()}</Einzelseite>
    }

    return (
        <div className="app">
            <Mainlayout
                haushalt={daten.haushalt}
                mitglieder={daten.mitglieder}
                angemeldeterNutzer={nutzer}
                haushalte={haushalte}
                aktiverHaushaltId={haushaltId}
                onHaushaltWechsel={onHaushaltWechsel}
                aktiveSeite={ansicht.seite}
                onNavigation={wechsleHauptseite}
                onNeueAusgabe={() => oeffneSeite(SEITEN.AUSGABE_NEU)}
                onAbmelden={onAbmelden}
            >
                {zeigeSeite()}
            </Mainlayout>
        </div>
    )
}