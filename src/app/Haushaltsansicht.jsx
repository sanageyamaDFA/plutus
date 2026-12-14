import { useState } from 'react'
import { Mainlayout } from './layout/Mainlayout'
import { SEITEN, HAUPTSEITEN } from './seiten'
import { Platzhalterseite } from '../shared/seiten/Platzhalterseite'
import { Ausgabedetailseite } from '../features/ausgaben/Ausgabedetailseite'
import { Ausgabenseite } from '../features/ausgaben/Ausgabenseite'
import { Uebersichtsseite } from '../features/auswertung/Uebersichtsseite'
import { Einzellayout } from './layout/Einzellayout'
import { Ausgabeformularseite } from '../features/ausgaben/Ausgabeformularseite'
import { Kategoriedetailseite } from '../features/auswertung/Kategoriedetailseite'
import { Ladefehlerseite } from '../shared/seiten/Ladefehlerseite'
import { Haushaltsseite } from '../features/haushalte/Haushaltsseite'
import { Ladeanzeige } from '../shared/ui/Ladeanzeige'
import { useHaushalte } from './HaushalteContext'
import { useSitzung } from './SitzungContext'
import { useHaushaltsdaten } from './useHaushaltsdaten'
import { LADESTATUS } from '../shared/hooks/useServerdaten'
import { findeNachId } from '../shared/lib/listen'
import './App.css'
import { Statistikseite } from '../features/auswertung/Statistikseite'



export function Haushaltsansicht({
    zeitraum,
    onZeitraumAenderung
}) {
    const { zugang, nutzer, meldeAb } = useSitzung()
    const { aktiverHaushalt, benenneHaushaltUm, verlasseHaushalt } = useHaushalte()
    const haushaltId = aktiverHaushalt.id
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
                    <Uebersichtsseite
                        ausgaben={daten.ausgaben}
                        kategorien={daten.kategorien}
                        personen={daten.personen}
                        zeitraum={zeitraum}
                        onZeitraumAenderung={onZeitraumAenderung}
                        onAusgabeAuswahl={(ausgabeId) => oeffneSeite(SEITEN.AUSGABEDETAIL, { ausgabeId })}
                        onKategorieAuswahl={oeffneKategorie}
                    />
                )
            case SEITEN.AUSGABEN:
                return <Ausgabenseite
                    ausgaben={daten.ausgaben}
                    kategorien={daten.kategorien}
                    personen={daten.personen}
                    onAusgabeAuswahl={(ausgabeId) => oeffneSeite(SEITEN.AUSGABEDETAIL, { ausgabeId })}
                />

            case SEITEN.AUSGABEDETAIL: {
                const ausgabe = findeNachId(daten.ausgaben, ansicht.ausgabeId)
                if (!ausgabe) {
                    return <Platzhalterseite titel="Ausgabe nicht gefunden" />
                }
                return (
                    <Ausgabedetailseite
                        ausgabe={ausgabe}
                        kategorien={daten.kategorien}
                        personen={daten.personen}
                        onZurueck={geheZurueck}
                        onBearbeiten={() => oeffneSeite(SEITEN.AUSGABE_BEARBEITEN, { ausgabeId: ausgabe.id })}
                        onLoeschen={() => loescheAusgabe(ausgabe.id)}
                    />
                )
            }

            case SEITEN.AUSGABE_NEU: {
                return (
                    <Ausgabeformularseite
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        ehemaligeMitglieder={daten.ehemaligeMitglieder}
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
                    <Ausgabeformularseite
                        ausgabe={ausgabe}
                        kategorien={daten.kategorien}
                        mitglieder={daten.mitglieder}
                        ehemaligeMitglieder={daten.ehemaligeMitglieder}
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
                    <Kategoriedetailseite
                        kategorie={kategorie}
                        ausgaben={daten.ausgaben}
                        kategorien={daten.kategorien}
                        personen={daten.personen}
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
                        ehemaligeMitglieder={daten.ehemaligeMitglieder}
                        zeitraum={zeitraum}
                        onZeitraumAenderung={onZeitraumAenderung}
                    />
                )

            case SEITEN.HAUSHALT:
                return (
                    <Haushaltsseite
                        haushaltsname={aktiverHaushalt.name}
                        mitglieder={daten.mitglieder}
                        ehemaligeMitglieder={daten.ehemaligeMitglieder}
                        nutzerId={nutzer.id}
                        onUmbenennen={(name) => benenneHaushaltUm(haushaltId, name)}
                        onVerlassen={() => verlasseHaushalt(haushaltId)}
                    />
                )
        }
    }


    if (daten.status === LADESTATUS.LAEDT) {
        return (
            <Einzellayout>
                <Ladeanzeige text="Daten werden geladen …" />
            </Einzellayout>
        )
    }

    if (daten.status === LADESTATUS.FEHLER) {
        return (
            <Einzellayout>
                <Ladefehlerseite onErneutVersuchen={daten.ladeErneut} onAbmelden={meldeAb} />
            </Einzellayout>
        )
    }

    if (!HAUPTSEITEN.includes(ansicht.seite)) {
        return <Einzellayout>{zeigeSeite()}</Einzellayout>
    }

    return (
        <div className="app">
            <Mainlayout
                mitglieder={daten.mitglieder}
                aktiveSeite={ansicht.seite}
                onNavigation={wechsleHauptseite}
                onNeueAusgabe={() => oeffneSeite(SEITEN.AUSGABE_NEU)}
            >
                {zeigeSeite()}
            </Mainlayout>
        </div>
    )
}