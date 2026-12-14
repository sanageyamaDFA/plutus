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
| `api` | Web API mit Express | 3001 → 3001 |
| `mongo` | MongoDB, Daten im Volume `mongo-daten` | nur im Docker-Netzwerk |
 
Die API startet erst, wenn die Datenbank bereit ist (Healthcheck in `compose.yaml`).
 
| Befehl | Zweck |
| --- | --- |
| `docker compose up -d --build` | starten; nach Codeänderungen werden betroffene Images neu gebaut |
| `docker compose ps` | Status der Container anzeigen |
| `docker compose logs api` | Ausgaben der Web API anzeigen |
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
 
Beide gehören zum Haushalt „Unser Haushalt“, Leandro zusätzlich zum Haushalt „Privat“.
 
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
| GET | `/haushalte/:haushaltId` | Haushalt mit Mitgliedern |
| GET | `/haushalte/:haushaltId/kategorien` | Kategorien des Haushalts |
| GET | `/haushalte/:haushaltId/ausgaben` | Alle Ausgaben des Haushalts |
| GET | `/haushalte/:haushaltId/ausgaben/:id` | Eine einzelne Ausgabe |
| POST | `/haushalte/:haushaltId/ausgaben` | Ausgabe anlegen |
| PUT | `/haushalte/:haushaltId/ausgaben/:id` | Ausgabe ändern |
| DELETE | `/haushalte/:haushaltId/ausgaben/:id` | Ausgabe löschen |

Ist der Nutzer kein Mitglied des Haushalts, antworten alle Endpunkte unter `/haushalte/:haushaltId` mit 404.
 
Testanfragen für alle Endpunkte, auch für Fehlerfälle, liegen in `server/http/ausgaben.http` (VS-Code-Erweiterung REST Client).
 
## Projektstruktur
 
```
plutus/
├── compose.yaml              Start aller Container
├── Dockerfile.api            Image der Web API
├── Dockerfile.frontend       Image der Oberfläche (Build mit Node.js, Auslieferung mit nginx)
├── .dockerignore             Dateien, die nicht in die Images gelangen
├── nginx/                    Konfiguration von nginx für die Oberfläche
├── server/
│   ├── server.js             Einstiegspunkt der API
│   ├── konfiguration.js      Einstellungen aus Umgebungsvariablen
│   ├── datenbank.js          Verbindung zu MongoDB
│   ├── routes/               HTTP-Endpunkte für Haushalte und Ausgaben
│   ├── repositories/         Datenzugriff auf Nutzer, Haushalte, Kategorien und Ausgaben
│   ├── validation/           Prüfung eingehender Daten
│   ├── middleware/           Prüfung von Anmeldung und Mitgliedschaft im Haushalt
│   ├── auth/                 Hashen von Passwörtern
│   ├── data/                 Beispieldaten und Standardkategorien
│   ├── scripts/              Befüllen der Datenbank
│   └── http/                 Testanfragen
├── public/                   Statische Dateien (Favicon, Symbole)
└── src/
    ├── main.jsx              Einstiegspunkt der Oberfläche
    ├── App.jsx               Prüft die Anmeldung, zeigt Anmeldeseite oder Hauptanwendung
    ├── Hauptanwendung.jsx    Lädt die Haushalte und merkt sich den aktiven Haushalt
    ├── Haushaltsansicht.jsx  Seiten und Navigation innerhalb eines Haushalts
    ├── api/                  Anfragen an die API
    ├── auth/                 Cookie für die Anmeldung
    ├── hooks/                Anmeldung, Haushaltsauswahl, Laden und Ändern der Daten
    ├── components/           Bausteine (ui, layout, ausgaben, kategorien, auswertung)
    ├── pages/                Seiten
    ├── navigation/           Seitennamen
    └── utils/                Hilfsfunktionen für Datum, Beträge und Berechnungen
```
 
## Hinweise
 
- Die Anwendung ist für die lokale Entwicklung eingerichtet. Basic-Authentifizierung überträgt das Passwort nur kodiert, im echten Einsatz ist HTTPS erforderlich.
- Noch nicht umgesetzt: Registrierung, Haushalte anlegen, Mitglieder einladen und die Seite „Haushalt“.
 