import { STANDARDKATEGORIEN } from './standardkategorien.js'

export const nutzer = [
    { id: 'm1', name: 'Leandro', initial: 'L', farbe: 'salbei', email: 'leandro@beispiel.de' },
    { id: 'm2', name: 'Max', initial: 'M', farbe: 'sand', email: 'max@beispiel.de' },
]

export const haushalte = [
    { id: 'h1', name: 'Unser Haushalt', mitgliedIds: ['m1', 'm2'] },
    { id: 'h2', name: 'Privat', mitgliedIds: ['m1'] },
]

function kategorienFuer(haushaltId, praefix) {
    return STANDARDKATEGORIEN.map((kategorie, index) => ({
        ...kategorie,
        id: `${praefix}${index + 1}`,
        haushaltId,
    }))
}

export const kategorien = [...kategorienFuer('h1', 'k'), ...kategorienFuer('h2', 'p')]

function ausgabenFuer(haushaltId) {
    return (nummer, beschreibung, betragInCent, kategorieId, datum, bezahltVon, notiz = '') => ({
        id: `a${nummer}`,
        haushaltId,
        beschreibung,
        betragInCent,
        kategorieId,
        datum,
        bezahltVon,
        notiz,
        // Spätere Nummern gelten als später erfasst
        erstelltAm: `${datum}T12:${String(nummer % 60).padStart(2, '0')}:00.000Z`,
    })
}

const gemeinsam = ausgabenFuer('h1')
const privat = ausgabenFuer('h2')

function ausgabe(nummer, beschreibung, betragInCent, kategorieId, datum, bezahltVon, notiz = '') {
    return {
        id: `a${nummer}`,
        haushaltId: 'h1',
        beschreibung,
        betragInCent,
        kategorieId,
        datum,
        bezahltVon,
        notiz,
        erstelltAm: `${datum}T12:${String(nummer).padStart(2, '0')}:00.000Z`,
    }
}

export const ausgaben = [
    gemeinsam(1, 'Rewe', 4780, 'k1', '2026-10-12', 'm1', 'Wocheneinkauf'),
    gemeinsam(2, 'Kino', 2400, 'k3', '2026-10-12', 'm2'),
    gemeinsam(3, 'Tankstelle', 5830, 'k4', '2026-10-11', 'm2'),
    gemeinsam(4, 'dm', 1845, 'k2', '2026-10-11', 'm1'),
    gemeinsam(5, 'Apotheke', 1290, 'k5', '2026-10-10', 'm1'),
    gemeinsam(6, 'Aldi', 3215, 'k1', '2026-10-09', 'm2'),
    gemeinsam(7, 'Bäckerei', 860, 'k1', '2026-10-09', 'm1'),
    gemeinsam(8, 'Edeka', 6120, 'k1', '2026-10-08', 'm2'),
    gemeinsam(9, 'Restaurant', 7505, 'k3', '2026-10-08', 'm1', 'Geburtstagsessen'),
    gemeinsam(10, 'Rewe', 5430, 'k1', '2026-10-07', 'm1'),
    gemeinsam(11, 'Optiker', 3210, 'k5', '2026-10-07', 'm2'),
    gemeinsam(12, 'IKEA', 6490, 'k2', '2026-10-06', 'm1', 'Regal'),
    gemeinsam(13, 'Bowling', 2485, 'k3', '2026-10-05', 'm2'),
    gemeinsam(14, 'Lidl', 3895, 'k1', '2026-10-05', 'm2'),
    gemeinsam(15, 'Parkhaus', 1270, 'k4', '2026-10-04', 'm1'),
    gemeinsam(16, 'Wochenmarkt', 2640, 'k1', '2026-10-04', 'm1'),
    gemeinsam(17, 'Café', 2500, 'k3', '2026-10-03', 'm1'),
    gemeinsam(18, 'Geschenk', 3000, 'k6', '2026-10-03', 'm1', 'Für Oma'),
    gemeinsam(19, 'Rewe', 4300, 'k1', '2026-10-02', 'm2'),
    gemeinsam(20, 'Internet', 4165, 'k2', '2026-10-02', 'm2'),
    gemeinsam(21, 'Fahrradreparatur', 2500, 'k4', '2026-10-01', 'm1'),
    gemeinsam(22, 'Stromabschlag', 8500, 'k2', '2026-10-01', 'm1'),
    gemeinsam(23, 'Rewe', 3990, 'k1', '2026-09-29', 'm1'),
    gemeinsam(24, 'Tankstelle', 6140, 'k4', '2026-09-28', 'm2'),

    privat(101, 'Fitnessstudio', 2990, 'p5', '2026-12-01', 'm1'),
    privat(102, 'Buchhandlung', 2390, 'p3', '2026-12-02', 'm1', 'Geschenk für mich'),
    privat(103, 'Friseur', 2500, 'p6', '2026-11-20', 'm1'),
]