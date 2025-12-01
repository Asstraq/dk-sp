const { message } = require("statuses")
const restaurantModel = require("../models/restaurantModel")

const createRestaurantController = async (req,res) => {
    try {
        const{name,
             address,
            phone,
            opening_hours
        } = req.body
        //Validation
        if(!name || !address || !phone || !opening_hours){
            return res.status(500).send({
                success:false,
                message:'please provide title and adress'
            })
        }
const newRestaurant = new restaurantModel({name,
             address,
            phone,
            opening_hours})

        await newRestaurant.save()
        res.status(200).send({
            success:true,
            message:'New Restaurant Created successfully',
            restaurant: newRestaurant,
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Create Restaurant Api ',
            error
        })
        
    }
}
// get all restaurants

const getAllRestaurantConroller = async (req,res) => {
    try {
        const { sortBy = 'name', limit = 10, page = 1 } = req.query;
        const sortOptions = {};
        if (sortBy === 'name' || sortBy === 'address') {
            sortOptions[sortBy] = 1;
        }
        const skip = (page - 1) * limit;
        const restaurants = await restaurantModel.find({}).sort(sortOptions).skip(skip).limit(parseInt(limit));
        const totalCount = await restaurantModel.countDocuments();
        if(!restaurants || restaurants.length === 0){
            return res.status(404).send({
                success:false,
                message:'No restaurant available'
            })
        }
        res.status(200).send({
            success:true,
            totalCount,
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalCount / limit),
            restaurants,
        })


    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'ERROR IN GETTING ALL RESTAURANTS API',
            error

        })
    }
}
//GET RESTAURANT BY ID
const getRestaurantByIdController = async (req, res) => {
  try {
    const restaurantId = req.params.id;
    if(!restaurantId){
        return res.status(404).send({
            success:false,
            message:'please provide restaurant id'
        })
    }
    // find restaurant
    const restaurant = await restaurantModel.findById(restaurantId);

    if (!restaurant) {
      return res.status(404).send({
        success: false,
        message: 'No restaurant found',
      });
    }

    res.status(200).send({
      success: true,
      restaurant,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: 'Error in getting restaurant by ID',
      error,
    });
  }
};

// const delete RestaurantCONTROLLER
const deleteRestaurantController = async (req,res) =>{
    try {
        const restaurantId = req.params.id
        if(!restaurantId){
            return res.status(404).send({
                success:false,
                message:'No restaurant found'
            })
        }
        await restaurantModel.findByIdAndDelete(restaurantId);
        res.status(200).send({
            success:true,
            message:'Restaurant Deleted Successfully'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in delete restaurant api',
            error
        })

    }
}


// update restaurant
const updateRestaurantController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, phone, opening_hours } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (address !== undefined) updateData.address = address;
    if (phone !== undefined) updateData.phone = phone;
    if (opening_hours !== undefined) updateData.opening_hours = opening_hours;

    const updatedRestaurant = await restaurantModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedRestaurant) {
      return res.status(404).send({
        success: false,
        message: 'No restaurant found with this ID',
      });
    }

    res.status(200).send({
      success: true,
      message: 'Restaurant updated successfully',
      restaurant: updatedRestaurant,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: 'Error in update restaurant API',
      error,
    });
  }
};

module.exports = {createRestaurantController,
     getAllRestaurantConroller,
     getRestaurantByIdController,
     updateRestaurantController,
    deleteRestaurantController,
    }
