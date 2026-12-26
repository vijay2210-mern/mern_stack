const mongoose =  require('mongoose');

const userSchema  = new mongoose.Schema({
    username : String,
    fullName : String,
    email : String,
    password : String,
    bio : String,
    profileimage : String,
    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]


});
module.exports =  mongoose.model("User",userSchema );