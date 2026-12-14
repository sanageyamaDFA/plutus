import { Ladeanzeige } from '../shared/ui/Ladeanzeige'
import { Einzellayout } from './layout/Einzellayout'
import { ANMELDESTATUS, useAnmeldung } from '../features/anmeldung/useAnmeldung'
import { SitzungContext } from './SitzungContext'
import { Hauptanwendung } from './Hauptanwendung'
import { Anmeldeseite } from '../features/anmeldung/Anmeldeseite'
import './App.css'

export function App() {
  const anmeldung = useAnmeldung()

  if (anmeldung.status === ANMELDESTATUS.PRUEFEND) {
    return (
      <Einzellayout>
        <Ladeanzeige text="Anmeldung wird geprüft …" />
      </Einzellayout>
    )
  }

  if (anmeldung.status === ANMELDESTATUS.ABGEMELDET) {
    return (
      <Einzellayout>
        <Anmeldeseite onAnmelden={anmeldung.meldeAn} />
      </Einzellayout>
    )
  }

  const sitzung = { zugang: anmeldung.zugang, nutzer: anmeldung.nutzer, meldeAb: anmeldung.meldeAb }

  return (
    <SitzungContext value={sitzung}>
      <Hauptanwendung />
    </SitzungContext>
  )
}