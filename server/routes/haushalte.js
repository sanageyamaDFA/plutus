import { Router } from 'express'
import { pruefeMitgliedschaft } from '../middleware/mitgliedschaft.js'
import { haushaltRepository } from '../repositories/haushalte.js'
import { kategorienRepository } from '../repositories/kategorien.js'
import { nutzerRepository } from '../repositories/nutzer.js'
import { ausgabenRouter } from './ausgaben.js'

export const haushalteRouter = Router()

haushalteRouter.get('/', async (req, res) => {
    const haushalte = await haushaltRepository.findeAlleFuerNutzer(req.nutzer.id)
    res.json(haushalte.map(({ id, name }) => ({ id, name })))
})

haushalteRouter.use('/:haushaltId', pruefeMitgliedschaft)

haushalteRouter.get('/:haushaltId', async (req, res) => {
    const mitglieder = await nutzerRepository.findeMehrere(req.haushalt.mitgliedIds)
    res.json({ id: req.haushalt.id, name: req.haushalt.name, mitglieder })
})

haushalteRouter.get('/:haushaltId/kategorien', async (req, res) => {
    res.json(await kategorienRepository.findeAlle(req.haushaltId))
})

haushalteRouter.use('/:haushaltId/ausgaben', ausgabenRouter)