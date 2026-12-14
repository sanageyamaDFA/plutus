import { Ladeanzeige } from '../shared/ui/Ladeanzeige'
import { Einzelseite } from './layout/Einzelseite'
import { ANMELDESTATUS, useAnmeldung } from '../features/anmeldung/useAnmeldung'
import { SitzungContext } from './SitzungContext'
import { Hauptanwendung } from './Hauptanwendung'
import { Anmeldeseite } from '../features/anmeldung/Anmeldeseite'
import './App.css'

export function App() {
  const anmeldung = useAnmeldung()

  if (anmeldung.status === ANMELDESTATUS.PRUEFEND) {
    return (
      <Einzelseite>
        <Ladeanzeige text="Anmeldung wird geprüft …" />
      </Einzelseite>
    )
  }

  if (anmeldung.status === ANMELDESTATUS.ABGEMELDET) {
    return (
      <Einzelseite>
        <Anmeldeseite onAnmelden={anmeldung.meldeAn} />
      </Einzelseite>
    )
  }

  const sitzung = { zugang: anmeldung.zugang, nutzer: anmeldung.nutzer, meldeAb: anmeldung.meldeAb }

  return (
    <SitzungContext value={sitzung}>
      <Hauptanwendung />
    </SitzungContext>
  )
}