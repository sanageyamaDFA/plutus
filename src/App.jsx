import { Ladeanzeige } from './components/ui/Ladeanzeige'
import { Einzelseite } from './components/layout/Einzelseite'
import { ANMELDESTATUS, useAnmeldung } from './hooks/useAnmeldung'
import { SitzungContext } from './context/SitzungContext'
import { Hauptanwendung } from './Hauptanwendung'
import { Anmeldeseite } from './pages/Anmeldeseite'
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