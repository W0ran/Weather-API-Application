require('dotenv').config()

const express = require('express')
const cors = require('cors')

// импорт маршрутов
const weatherRoutes = require('./routes/weather')
const countryRoutes = require('./routes/country')
const sunRoutes = require('./routes/sun')

// импорт middlewares
const logger = require('./middlewares/logger')
const errorHandler = require('./middlewares/errorHandler')

const app = express()

// базовые middlewares
app.use(cors())
app.use(express.json())
app.use(express.static('public'))
app.use(logger)

// маршруты
app.use('/api/weather', weatherRoutes)
app.use('/api/extra/country', countryRoutes)
app.use('/api/extra/sun', sunRoutes)

// обработка ошибок
app.use(errorHandler)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('Server started on port', PORT))
