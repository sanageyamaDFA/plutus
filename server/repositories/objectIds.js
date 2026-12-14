import { ObjectId } from 'mongodb'

const OBJECT_ID_MUSTER = /^[0-9a-f]{24}$/i

export function alsObjectId(text) {
    return typeof text === 'string' && OBJECT_ID_MUSTER.test(text) ? new ObjectId(text) : null
}

export function alsText(objectId) {
    return objectId.toHexString()
}

export function erzeugeId() {
    return alsText(new ObjectId())
}