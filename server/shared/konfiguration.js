export const konfiguration = Object.freeze({
  port: Number(process.env.PORT) || 3001,
  mongodbUrl: process.env.MONGODB_URL || 'mongodb://localhost:27017',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
})