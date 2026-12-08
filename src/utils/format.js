const euroFormat = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
})

const veraenderungsFormat = new Intl.NumberFormat('de-DE', {
    style: 'percent',
    maximumFractionDigits: 0,
    signDisplay: 'exceptZero',
})

export function formatiereEuro(betrag) {
    return euroFormat.format(betrag)
}

// Regex-Expression -> Ziffern optional mit Komma oder Punkt sowie 2 Nachkommastellen
const BETRAGSMUSTER = /^\d+([.,]\d{1,2})?$/


export function leseBetrag(text) {
    const bereinigt = text.trim()
    if (!BETRAGSMUSTER.test(bereinigt)) {
        return null
    }
    return Number(bereinigt.replace(',', '.'))
}

export function betragAlsEingabe(betrag) {
    return betrag.toFixed(2).replace('.', ',')
}

export function formatiereVeraenderung(prozent) {
    return veraenderungsFormat.format(prozent / 100)
}