const NAME = 'plutus_zugang'
const GUELTIGKEIT_SEKUNDEN = 60 * 60

export function speichereZugang(zugang) {
    document.cookie = `${NAME}=${encodeURIComponent(zugang)}; max-age=${GUELTIGKEIT_SEKUNDEN}; path=/; SameSite=Strict`
}

export function leseZugang() {
    const eintrag = document.cookie.split('; ').find((cookie) => cookie.startsWith(`${NAME}=`))
    return eintrag ? decodeURIComponent(eintrag.slice(NAME.length + 1)) : null
}

export function loescheZugang() {
    document.cookie = `${NAME}=; max-age=0; path=/; SameSite=Strict`
}