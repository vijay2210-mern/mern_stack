const mongoose =  require('mongoose');

const postSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        required:true,
        ref : "User",

    },

    content : String,
    image : String,

    likes : [
        {
            type :mongoose.Schema.Types.ObjectId,
            ref:"user",
        }
    ]


});

module.exports = mongoose.model("post", postSchema);