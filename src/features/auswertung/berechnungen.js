export function berechneGesamtbetrag(eintraege) {
    return eintraege.reduce((summe, eintrag) => summe + eintrag.betrag, 0)
}

export function berechneAnteil(betrag, gesamtbetrag) {
    if (gesamtbetrag == 0) {
        return 0
    }
    return (betrag / gesamtbetrag) * 100
}
function berechneSummenNach(ausgaben, eintraege, verweisfeld) {
    return eintraege.map((eintrag) => {
        const zugehoerige = ausgaben.filter((ausgabe) => ausgabe[verweisfeld] === eintrag.id)
        return { ...eintrag, betrag: berechneGesamtbetrag(zugehoerige) }
    })
}

export function berechneKategorieSummen(ausgaben, kategorien) {
    return berechneSummenNach(ausgaben, kategorien, 'kategorieId')
}

export function berechnePersonenSummen(ausgaben, mitglieder) {
    return berechneSummenNach(ausgaben, mitglieder, 'bezahltVon')
}

export function berechneVeraenderung(aktuell, vorher) {
    if (vorher === 0) {
        return null
    }
    return ((aktuell - vorher) / vorher) * 100
}