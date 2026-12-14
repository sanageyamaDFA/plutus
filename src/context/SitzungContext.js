import { createContext, use } from 'react'

export const SitzungContext = createContext(null)

export function useSitzung() {
    const sitzung = use(SitzungContext)
    if (!sitzung) {
        throw new Error('useSitzung funktioniert nur innerhalb von <SitzungContext>.')
    }
    return sitzung
}