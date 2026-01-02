const express = require('express')
const { getCountry } = require('../controllers/countryController')

const router = express.Router()

router.get('/', getCountry)

module.exports = router