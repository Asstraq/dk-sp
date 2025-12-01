const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')
const { createMenuController, getMenusController, updateMenuController, deleteMenuController } = require('../controllers/menuController')
const router =  express.Router()

//routes

// Create Menus (admin only)
router.post('/create',authMiddleware, adminMiddleware, createMenuController)

// Get all menus (public)
router.get('/getAll', getMenusController)

//update menu (admin only)
router.put('/update/:id',authMiddleware, adminMiddleware, updateMenuController)

//Delete menu (admin only)
router.delete('/delete/:id',authMiddleware, adminMiddleware, deleteMenuController)
module.exports = router
