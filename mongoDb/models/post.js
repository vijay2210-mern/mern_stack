const mongoose =  require('mongoose');

const postSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        required:true,
        ref : "User",

    },

    content : String,
    image : String,



});

module.exports = mongoose.model("post", postSchema);