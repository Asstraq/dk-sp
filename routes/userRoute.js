const express = require('express')
const { getUserController, updateUserController, resetPasswordController, deleteProfileController, getAllUsersController, updateUserByIdController, deleteUserByIdController } = require('../controllers/userController')
const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')
const router =  express.Router()

//routes

//Get USER (own profile)
router.get('/getUser', authMiddleware , getUserController)

//Get ALL USERS (admin only)
router.get('/getAll', authMiddleware, adminMiddleware, getAllUsersController)

//Update Profile (own profile)
router.put('/updateUser', authMiddleware, updateUserController)

//Update USER BY ID (admin any, user own)
router.put('/update/:id', authMiddleware, updateUserByIdController)

//Reset pwd
router.post('/resetPassword' , authMiddleware, resetPasswordController)

//delete User (own profile)
router.delete('/deleteUser', authMiddleware, deleteProfileController);

// DELETE USER BY ID (admin any, user own)
router.delete('/delete/:id', authMiddleware, deleteUserByIdController);

module.exports = router
