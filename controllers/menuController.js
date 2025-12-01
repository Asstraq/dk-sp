const { message } = require("statuses");
const menuModel = require("../models/menuModel");

// CREATE MENU CONTROLLER
const createMenuController = async (req, res) => {
  try {
    const { restaurant_id, name, description, price, category } = req.body;

    // Validation 
    if (!restaurant_id || !name || price == null) {
      return res.status(400).send({
        success: false,
        message: 'Please provide restaurant_id, name, and price',
      });
    }

    // Création du menu
    const newMenu = new menuModel({
      restaurant_id,
      name,
      description,
      price,
      category,
    });

    await newMenu.save();

    res.status(201).send({
      success: true,
      message: 'Menu created successfully',
      menu: newMenu,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: 'Error in Create Menu API',
      error,
    });
  }
};

// GET ALL MENUS
const getMenusController = async (req, res) => {
  try {
    const { sortBy = 'price', limit = 10, page = 1, category } = req.query;
    const sortOptions = {};
    if (sortBy === 'price' || sortBy === 'category') {
      sortOptions[sortBy] = sortBy === 'price' ? 1 : 1;
    }
    const filter = {};
    if (category) {
      filter.category = category;
    }
    const skip = (page - 1) * limit;
    const menus = await menuModel.find(filter).sort(sortOptions).skip(skip).limit(parseInt(limit));
    const totalCount = await menuModel.countDocuments(filter);
    if (!menus || menus.length === 0) {
      return res.status(404).send({
        success: false,
        message: 'No menus found',
      });
    }
    res.status(200).send({
      success: true,
      totalCount,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalCount / limit),
      menus,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error in get Menus API',
      error,
    });
  }
};

// update menu
const updateMenuController = async (req, res) => {
  try {
    const { id } = req.params;
    const { restaurant_id, name, description, price, category } = req.body;

    const updateData = {};
    if (restaurant_id !== undefined) updateData.restaurant_id = restaurant_id;
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (category !== undefined) updateData.category = category;

    const updatedMenu = await menuModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true } 
    );

    if (!updatedMenu) {
      return res.status(404).send({
        success: false,
        message: 'No menu found with this ID',
      });
    }

    res.status(200).send({
      success: true,
      message: 'Menu updated successfully',
      menu: updatedMenu,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: 'Error in update API',
      error,
    });
  }
};

// Delete Menu
const deleteMenuController = async (req,res) => {
    try {
        const {id} = req.params
        if(!id){
            return res.status(500).send({
                success:false,
                message:'Please provide menu id'
            })
        }
      const menu = await menuModel.findById(id)
        if(!menu){
            return res.status(500).send({
                success:false,
                message:'no Menuu found by this id'
            })
        }
    await menuModel.findByIdAndDelete(id)
    res.status(200).send({
        success:true,
        message:'Menu deleted successfuly'
    })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'error in deleting api'
        })
    }
}



module.exports = { createMenuController,
     getMenusController , 
     updateMenuController,
     deleteMenuController,
    };
