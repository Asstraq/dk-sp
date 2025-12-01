const express = require('express')

const {UserController} = require('../controllers/controller')
//router object

const router = express.Router()

//routes
router.get('/user',UserController)





//export

module.exports  = router