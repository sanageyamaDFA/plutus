import { Router } from 'express'
import { pruefeMitgliedschaft } from './mitgliedschaft.middleware.js'
import { haushalteRepository } from './haushalte.repository.js'
import { kategorienRepository } from '../kategorien/kategorien.repository.js'
import { ladeHaushaltsdetails, legeHaushaltAn, verlasseHaushalt } from './haushalte.service.js'
import { hatFehler } from '../shared/validation.js'
import { bereinigeHaushalt, pruefeHaushalt } from './haushalte.validation.js'
import { ausgabenRouter } from '../ausgaben/ausgaben.routes.js'

export const haushalteRouter = Router()

function alsListeneintrag({ id, name }) {
    return { id, name }
}

haushalteRouter.get('/', async (req, res) => {
    const haushalte = await haushalteRepository.findeAlleFuerNutzer(req.nutzer.id)
    res.json(haushalte.map(alsListeneintrag))
})

haushalteRouter.post('/', async (req, res) => {
    const fehler = pruefeHaushalt(req.body)
    if (hatFehler(fehler)) {
        return res.status(400).json({ fehler: 'Ungültige Eingaben.', felder: fehler })
    }
    const { name } = bereinigeHaushalt(req.body)
    const haushalt = await legeHaushaltAn(name, req.nutzer.id)
    res.status(201).json(alsListeneintrag(haushalt))
})

// Ab hier nur für Mitglieder des jeweiligen Haushalts
haushalteRouter.use('/:haushaltId', pruefeMitgliedschaft)

haushalteRouter.get('/:haushaltId', async (req, res) => {
    res.json(await ladeHaushaltsdetails(req.haushalt))
})

haushalteRouter.patch('/:haushaltId', async (req, res) => {
    const fehler = pruefeHaushalt(req.body)
    if (hatFehler(fehler)) {
        return res.status(400).json({ fehler: 'Ungültige Eingaben.', felder: fehler })
    }
    const { name } = bereinigeHaushalt(req.body)
    const haushalt = await haushalteRepository.benenneUm(req.haushaltId, name)
    res.json(alsListeneintrag(haushalt))
})

haushalteRouter.delete('/:haushaltId/mitgliedschaft', async (req, res) => {
    await verlasseHaushalt(req.haushaltId, req.nutzer.id)
    res.status(204).end()
})

haushalteRouter.get('/:haushaltId/kategorien', async (req, res) => {
    res.json(await kategorienRepository.findeAlle(req.haushaltId))
})

haushalteRouter.use('/:haushaltId/ausgaben', ausgabenRouter)