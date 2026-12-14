# Plutus – gemeinsames Haushaltsbuch
 
Plutus ist ein minimalistisches Haushaltsbuch für Paare und WGs. Mehrere Personen erfassen ihre Ausgaben in einem gemeinsamen Haushalt und sehen auf einen Blick, wofür im Monat Geld ausgegeben wurde – werbefrei und ohne Zugriff auf Bankkonten.
 
Einzelprojekt im Modul „Webtechnologien und mobile Anwendungen“, WiSe 2026/27.
 
## Funktionen
 
- Anmeldung mit E-Mail und Passwort, Abmelden über das Seitenmenü
- Übersicht mit Ringdiagramm und Ausgaben nach Kategorien, wahlweise für Woche, Monat oder Jahr
- Statistik mit Verlauf, Vergleich zum vorherigen Zeitraum und Anteilen nach Person
- Ausgabenliste nach Tagen gruppiert, mit Filter nach Kategorie
- Ausgaben anlegen, bearbeiten und löschen
- Gemeinsamer Haushalt: alle Mitglieder sehen und bearbeiten dieselben Ausgaben
- Mehrere Haushalte pro Person, z. B. ein gemeinsamer und ein privater: Wechsel über den Haushaltsnamen in der Kopfzeile, der zuletzt gewählte Haushalt wird im Browser gemerkt
- Haushalte anlegen, umbenennen und verlassen; wer als Letzte:r geht, löscht den Haushalt samt Daten
- Ehemalige Mitglieder: Ihre Ausgaben bleiben erhalten und werden weiter mit Namen angezeigt
- Responsive: für das Smartphone gestaltet, auf dem Desktop mit Seitenleiste
 
## Technologien
 
| Bereich | Technologie |
| --- | --- |
| Client | React mit Vite, Symbole aus lucide-react, im Container ausgeliefert mit nginx |
| Server | Node.js mit Express 5 |
| Datenbank | MongoDB |
| Container | Docker und Docker Compose |
 
## Start mit Docker (empfohlen)
 
Voraussetzung ist nur [Docker Desktop](https://www.docker.com/products/docker-desktop/). Node.js und MongoDB müssen dafür nicht installiert sein.
 
```bash
docker compose up -d --build           # alle Container bauen und starten
docker compose exec api npm run seed   # einmalig: Datenbank mit Beispieldaten befüllen
```
 
Danach ist die Anwendung unter http://localhost:8080 erreichbar.
 
| Container | Inhalt | Port |
| --- | --- | --- |
| `frontend` | gebaute Oberfläche, ausgeliefert mit nginx | 8080 → 80 |
| `loadbalancer` | nginx, verteilt die Anfragen auf die API-Container (`least_conn`) | 3001 → 80 |
| `api` | Web API mit Express, drei Container | nur im Docker-Netzwerk |
| `mongo` | MongoDB, Daten im Volume `mongo-daten` | nur im Docker-Netzwerk |
 
Die API startet erst, wenn die Datenbank bereit ist (Healthcheck in `compose.yaml`).
 
| Befehl | Zweck |
| --- | --- |
| `docker compose up -d --build` | starten; nach Codeänderungen werden betroffene Images neu gebaut |
| `docker compose ps` | Status der Container anzeigen |
| `docker compose logs -f api loadbalancer` | laufend anzeigen, welcher Container welche Anfrage beantwortet |
| `docker compose up -d --scale api=5` | Anzahl der API-Container ändern, der Load Balancer erkennt sie selbst |
| `docker compose down` | Container stoppen und entfernen, die Daten bleiben erhalten |
| `docker compose down -v` | zusätzlich das Volume und damit alle Daten löschen |
 
## Lokale Entwicklung ohne Docker
 
Voraussetzungen:
 
- Node.js (entwickelt mit Version 24)
- MongoDB Community Server, erreichbar unter `mongodb://localhost:27017`
 
Laufen die Container noch, vorher `docker compose stop` ausführen, sonst sind die Ports belegt.
 
```bash
npm install
npm run seed      # einmalig: Datenbank mit Beispieldaten befüllen
npm run server    # API unter http://localhost:3001
npm run dev       # Oberfläche unter http://localhost:5173 (zweites Terminal)
```
 
> `npm run seed` löscht die Datenbank `plutus` vollständig und legt die Beispieldaten neu an. Das gilt auch innerhalb des Containers.
 
## Testzugänge
 
| E-Mail | Passwort |
| --- | --- |
| leandro@beispiel.de | plutus |
| max@beispiel.de | plutus |
| lia@beispiel.de | plutus |
 
Leandro und Max gehören zum Haushalt „Unser Haushalt“, Leandro zusätzlich zum Haushalt „Privat“. Lia ist im September aus „Unser Haushalt“ ausgezogen und gehört keinem Haushalt an.
 
## Skripte
 
| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Oberfläche im Entwicklungsmodus starten |
| `npm run server` | API starten, Neustart bei jeder Änderung |
| `npm run seed` | Datenbank mit Beispieldaten befüllen |
| `npm run build` | Oberfläche für die Auslieferung bauen |
| `npm run lint` | Code mit dem Linter prüfen |
 
## Konfiguration
 
Die Web API liest ihre Einstellungen aus Umgebungsvariablen. Ohne gesetzte Variablen gelten die Werte für die lokale Entwicklung, in Docker setzt `compose.yaml` die passenden Werte.
 
| Variable | Standard | In Docker | Zweck |
| --- | --- | --- | --- |
| `PORT` | `3001` | `3001` | Port der Web API |
| `MONGODB_URL` | `mongodb://localhost:27017` | `mongodb://mongo:27017` | Verbindung zu MongoDB |
| `CORS_ORIGIN` | `http://localhost:5173` | `http://localhost:8080` | Adresse der Oberfläche, die die API aufrufen darf |
| `VITE_API_URL` | `http://localhost:3001` | `http://localhost:3001` | Adresse der API für die Oberfläche |
 
`VITE_API_URL` wird beim Bauen der Oberfläche fest eingesetzt, nicht erst beim Start des Containers.
 
## API
 
Alle Endpunkte außer `/login` erfordern Basic-Authentifizierung (`Authorization: Basic …`). Beträge werden in Cent übertragen.
 
| Methode | Pfad | Zweck |
| --- | --- | --- |
| POST | `/login` | Zugangsdaten prüfen, angemeldeten Nutzer liefern |
| GET | `/haushalte` | Haushalte, in denen der Nutzer Mitglied ist |
| POST | `/haushalte` | Haushalt mit Standardkategorien anlegen |
| GET | `/haushalte/:haushaltId` | Haushalt mit Mitgliedern und ehemaligen Mitgliedern |
| PATCH | `/haushalte/:haushaltId` | Haushalt umbenennen |
| DELETE | `/haushalte/:haushaltId/mitgliedschaft` | Haushalt verlassen; ohne verbleibende Mitglieder wird er samt Daten gelöscht |
| GET | `/haushalte/:haushaltId/kategorien` | Kategorien des Haushalts |
| GET | `/haushalte/:haushaltId/ausgaben` | Alle Ausgaben des Haushalts |
| GET | `/haushalte/:haushaltId/ausgaben/:id` | Eine einzelne Ausgabe |
| POST | `/haushalte/:haushaltId/ausgaben` | Ausgabe anlegen |
| PUT | `/haushalte/:haushaltId/ausgaben/:id` | Ausgabe ändern |
| DELETE | `/haushalte/:haushaltId/ausgaben/:id` | Ausgabe löschen |

Ist der Nutzer kein Mitglied des Haushalts, antworten alle Endpunkte unter `/haushalte/:haushaltId` mit 404.
 
Testanfragen für alle Endpunkte, auch für Fehlerfälle, liegen in `server/http/api.http` (VS-Code-Erweiterung REST Client).
 
## Projektstruktur
 
Server und Oberfläche sind nach Fachbereichen gegliedert: Alles, was zu Haushalten oder Ausgaben gehört, liegt in einem gemeinsamen Ordner.
 
```
plutus/
├── compose.yaml                  Start aller Container
├── Dockerfile.api                Image der Web API
├── Dockerfile.frontend           Image der Oberfläche (Build mit Node.js, Auslieferung mit nginx)
├── .dockerignore                 Dateien, die nicht in die Images gelangen
├── nginx/                        Konfiguration von nginx für Oberfläche und Load Balancer
├── server/
│   ├── server.js                 Einstiegspunkt der API
│   ├── shared/                   Konfiguration, Datenbankverbindung, gemeinsame Hilfen
│   ├── nutzer/                   Nutzer, Anmeldung und Passwörter
│   ├── haushalte/                Haushalte und Mitgliedschaft
│   ├── kategorien/               Kategorien und Standardkategorien
│   ├── ausgaben/                 Ausgaben
│   ├── seed/                     Beispieldaten und Befüllen der Datenbank
│   └── http/                     Testanfragen
├── public/                       Statische Dateien (Favicon, Symbole)
└── src/
    ├── main.jsx                  Einstiegspunkt der Oberfläche
    ├── index.css                 Design-Tokens und globale Klassen
    ├── app/                      Rahmen: Anmeldung prüfen, Haushalte laden, Navigation, Layouts
    ├── features/
    │   ├── anmeldung/            Anmeldeseite und Anmeldung
    │   ├── haushalte/            Haushaltsseite, Einstieg, Haushalte wechseln und verwalten
    │   ├── ausgaben/             Ausgaben ansehen, anlegen, bearbeiten
    │   ├── kategorien/           Kategoriesymbole und -auswahl
    │   └── auswertung/           Übersicht, Statistik, Kategoriedetail, Zeiträume
    └── shared/                   Allgemeines ohne Fachlogik
        ├── api/                  Anfragen an die API
        ├── hooks/                Laden vom Server, modale Dialoge
        ├── lib/                  Datum, Zahlen, Listen, Farben
        ├── seiten/               Lade- und Platzhalterseite
        └── ui/                   Bausteine wie Button, Eingabefeld, Dialoge
```
 
Namensregeln:
 
- **Server:** `<bereich>.<rolle>.js`, z. B. `haushalte.routes.js`, `haushalte.service.js`, `haushalte.repository.js`, `haushalte.validation.js`
- **Seiten** enden auf `…seite`, **Layouts** auf `…layout`, **Auswahl-Komponenten** auf `…auswahl`
- **Prüfung von Formularen** in `<formular>.validation.js` neben dem Formular
- Abhängigkeiten nur in eine Richtung: `app` → `features` → `shared`
 
## Hinweise
 
- Die Anwendung ist für die lokale Entwicklung eingerichtet. Basic-Authentifizierung überträgt das Passwort nur kodiert, im echten Einsatz ist HTTPS erforderlich.
- Noch nicht umgesetzt: Registrierung, Mitglieder einladen, Kategorien verwalten und Einstellungen.
 