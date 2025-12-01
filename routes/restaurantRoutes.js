const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')
const { createRestaurantController, getAllRestaurantConroller, getRestaurantByIdController, updateRestaurantController, deleteRestaurantController } = require('../controllers/restaurantController')
const router =  express.Router()

//routes

//Create Restaurant (admin only)
router.post('/create', authMiddleware, adminMiddleware, createRestaurantController)

// GET RESTAURANTS (public)
router.get('/getAll', getAllRestaurantConroller)

// GET RESTAURANT BY ID (public)
router.get('/get/:id',getRestaurantByIdController)

// UPDATE RESTAURANT (admin only)
router.put('/update/:id', authMiddleware, adminMiddleware, updateRestaurantController)

//DELETE RESTAURANT (admin only)
router.delete('/delete/:id',authMiddleware, adminMiddleware, deleteRestaurantController)


module.exports = router
