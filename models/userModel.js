const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

//schema

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required:[true,'email is required'],
        lowercase: true,
        trim: true
    },
    username :{
        type: String,
        required:[true,'username is required'],
        trim: true
    },
    password:{
        type: String,
        required:[true,'password is required']
    },
   role:{
    type: String,
    enum:['user','admin'],
    default:'user'
   },
   answer:{
    type: String,
    required:[true,'Answer is required']
   }
},{timestamps:true})

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

//export

module.exports = mongoose.model("User",userSchema)
