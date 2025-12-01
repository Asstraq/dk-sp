const { message } = require("statuses");
const userModel = require("../models/userModel");
const bcrypt = require('bcryptjs');

// GET USER DATA
const getUserController = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Utilisateur introuvable",
      });
    }

    res.status(200).send({
      success: true,
      message: "Utilisateur récupéré avec succès",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erreur dans getUserController",
      error,
    });
  }
};

//Update user (own profile)
const updateUserController = async(req,res) => {
    try {
        const user = await userModel.findById(req.userId)
        //validation
        if(!user){
            return res.status(404).send({
                success:false,
                message:'user not found'
            })
        }
    //update
    const {email,username,role} = req.body
    if(email) user.email = email
    if(username) user.username = username
    if(role) user.role = role
    //save user
    await user.save()
    res.status(200).send({
        success: true,
        message: 'User updated succesfully'
    })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in update api'
        })
    }
}
//Reset password
const resetPasswordController = async (req,res) => {
    try {
        const {email,newPassword,answer} = req.body
        if(!email || !newPassword || !answer){
            return res.status(500).send({
                success:false,
                message:'Please privide all fields'
            })
        }
        const user = await userModel.findOne({email,answer})
        if(!user){
            return res.status(500).send({
                success:false,
                message:'User Not found or invvalid answer'
            })
        }
           //hashing password
                var salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(newPassword, salt)
            user.password = hashedPassword
            await user.save();
        res.status(200).send({
            success: true,
            message: 'Password reset successfully'
        });


    } catch  (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'error in password reset api',
            error,
        })

        
    }
}
// Delete profile account
const deleteProfileController = async (req, res) => {
  try {
    //  Retrieves the user 
    const userId = req.userId;

    // Check User
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Utilisateur introuvable",
      });
    }

    // Delete account
    await userModel.findByIdAndDelete(userId);

    return res.status(200).send({
      success: true,
      message: "Votre compte a été supprimé avec succès",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Erreur lors de la suppression du compte",
      error: error.message,
    });
  }
};

// GET ALL USERS (admin only)
const getAllUsersController = async (req, res) => {
  try {
    const users = await userModel.find({}).select("-password");
    res.status(200).send({
      success: true,
      totalUsers: users.length,
      users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getAllUsers API",
      error,
    });
  }
};

// UPDATE USER BY ID (admin can update any, user own)
const updateUserByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: 'User not found',
      });
    }
    // Check if admin or own profile
    const currentUser = await userModel.findById(req.userId);
    if (currentUser.role !== 'admin' && req.userId !== id) {
      return res.status(403).send({
        success: false,
        message: 'Access denied',
      });
    }
    const { email, username, role } = req.body;
    if (email !== undefined) user.email = email;
    if (username !== undefined) user.username = username;
    if (role !== undefined && currentUser.role === 'admin') user.role = role; // Only admin can change role
    await user.save();
    res.status(200).send({
      success: true,
      message: 'User updated successfully',
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error in update user by id API',
      error,
    });
  }
};

// DELETE USER BY ID (admin can delete any, user own)
const deleteUserByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: 'User not found',
      });
    }
    // Check if admin or own profile
    const currentUser = await userModel.findById(req.userId);
    if (currentUser.role !== 'admin' && req.userId !== id) {
      return res.status(403).send({
        success: false,
        message: 'Access denied',
      });
    }
    await userModel.findByIdAndDelete(id);
    res.status(200).send({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error in delete user by id API',
      error,
    });
  }
};

module.exports = { 
    getUserController ,
     updateUserController , 
    resetPasswordController ,
    deleteProfileController,
    getAllUsersController,
    updateUserByIdController,
    deleteUserByIdController,
};
