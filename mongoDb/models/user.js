const mongoose =  require('mongoose');

const userSchema  = new mongoose.Schema({
    username :{
        type:String,
        required :true,
        min : 3,
        max:60
    } ,
    fullName :{
      type:  String,
      min :3,
      max:60
    },
    email :{
        type: String,
        required:true,

    },
    password : {
        type:String,
        required:true,
        min :8
    },
    bio : String,
    profileimage : String,
    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    post: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post"
    }
]


});
module.exports =  mongoose.model("User",userSchema );