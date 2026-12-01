import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

// Keine Ahnung was hier passiert, 100% KI

const scryptAsync = promisify(scrypt)
const SALZLAENGE = 16 // Warum Salz vro?? crying
const SCHLUESSELLAENGE = 64

// Passwort kann gehashed werden
export async function hashePasswort(passwort) {
    const salz = randomBytes(SALZLAENGE)
    const hash = await scryptAsync(passwort, salz, SCHLUESSELLAENGE)
    return `${salz.toString('hex')}:${hash.toString('hex')}`
}

// Gleiche Eingabe mit Hash ab
export async function pruefePasswort(passwort, gespeicherterHash) {
    const [salzHex, hashHex] = gespeicherterHash.split(':')
    const erwartet = Buffer.from(hashHex, 'hex')
    const berechnet = await scryptAsync(passwort, Buffer.from(salzHex, 'hex'), erwartet.length)
    return timingSafeEqual(erwartet, berechnet)
}