const mongoose = require('mongoose')

//schema

const menuSchema = new mongoose.Schema({
    restaurant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Menu name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      enum: ['starter', 'main', 'dessert', 'drink', 'other'],
      default: 'other',
    },
  },
{timestamps:true}
)
//export

module.exports = mongoose.model("Menus",menuSchema)
