const express = require('express');
const user = require("./MOCK_DATA.json");
const app = express();
const port = 8080;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});

app.get("/users",(req,res)=>{
    const html = `<ul>
    ${user.map((user)=>`<li> ${user.first_name} </li>`).join('')}
     $</ul>`

     res.send(html);
});

app.get("/api/users",(req,res)=>{
    res.json(user);
});

app.get("/api/users/:id",(req,res)=>{
    const id = Number(req.params.id);
    const users = user.find((user) => user.id ===id);
    return res.send(users);
});

app.post("/api/users",(req,res)=>{
    return res.send("post request")
});

app.patch("/api/users/:id",(req,res)=>{
    return res.send("patch request");
});

app.delete("/api/users/:id",(req,res)=>{
    return res.send("delete request");
});