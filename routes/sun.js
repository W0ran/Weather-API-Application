const express = require('express')
const { getSun } = require('../controllers/sunController')

const router = express.Router()

router.get('/', getSun)

module.exports = router
