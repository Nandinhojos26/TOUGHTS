const express = require('express')
const router = express.Router()
const ToughtControler = require('../controllers/ToughtController')

router.get('/', ToughtControler.showToughts)

module.exports = router