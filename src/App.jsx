import { Ladeanzeige } from './components/ui/Ladeanzeige'
import { Einzelseite } from './components/layout/Einzelseite'
import { ANMELDESTATUS, useAnmeldung } from './hooks/useAnmeldung'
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

  return (
    <Hauptanwendung
      zugang={anmeldung.zugang}
      mitglied={anmeldung.mitglied}
      onAbmelden={anmeldung.meldeAb}
    />
  )
}