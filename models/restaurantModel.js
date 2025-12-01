const mongoose = require('mongoose')

//schema

const restaurantSchema = new mongoose.Schema({
    name: String,
    address: String,
    phone: String,
    opening_hours: String,
},{timestamps:true})

//export

module.exports = mongoose.model("Restaurant",restaurantSchema)
