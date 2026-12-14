import { createContext, use } from 'react'

export const HaushalteContext = createContext(null)

export function useHaushalte() {
    const haushalte = use(HaushalteContext)
    if (!haushalte) {
        throw new Error('useHaushalte funktioniert nur innerhalb von <HaushalteContext>.')
    }
    return haushalte
}