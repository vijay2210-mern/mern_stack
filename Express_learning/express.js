const express = require("express");
const app = express();

app.listen(8080,()=>{
    console.log(`port listening on 8080`);
});

app.use(function(req,res,next){
    console.log("midlleware trigger");
    next();
})

app.get("/",function(req,res){
    res.send("this is a Express Website");
})


app.get("/profile" , (req,res)=>{
    res.send("here the person profile come")
});