const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const port = 8080;
const users =  require("./models/data");
const user = require("./models/user");
const post = require("./models/post");
const comment = require("./models/comment");
app.set("view engine" , 'ejs');
app.set("views" , path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname,"public")))

app.use(express.urlencoded({extended:true}));

mongoose.connect('mongodb://127.0.0.1:27017/twitter')
  .then(() => console.log('Connected!'));


app.get("/", async (req,res)=>{
    const userss =  await user.find().populate("post");
    let data =  userss;
    console.log(data);
    res.render("index.ejs" ,{data});
});

app.get("/post",(req,res)=>{
    res.render("new.ejs");
});

app.post("/post",(req,res)=>{
    let {username,fullName, email,password, bio,profileimage} = req.body;
    console.log(req.body);
    user.insertOne({
        username:username,
        fullName:fullName,
        email:email,
        password:password,
        bio:bio,
        profileimage:profileimage

    })
    res.redirect("/");

});

app.get("/post/:id",async(req,res)=>{
    let {id}=  req.params;
    let post = await user.findById(id);
    res.render("show.ejs",{post});

});
//create post
app.get("/post/:id/new",(req,res)=>{
    let {id} = req.params;
    res.render("createpost.ejs",{user:id});
});

app.post("/post/:id/new",async (req,res)=>{
    let {id} =  req.params
    let {content , image} =  req.body;
    console.log(req.body);
     // Create new post
    let newPost = new post({
        content: content,
        image: image,
        userId: id
    });

    await newPost.save();

    // Add post ID to user's post array
    await user.findByIdAndUpdate(id, {
        $push: { post: newPost._id }
    });

    res.redirect("/");
   
})


app.listen(port, ()=>{
    console.log(`server is listening on port ${port}`);
}
)