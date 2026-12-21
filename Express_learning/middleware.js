const express = require("express");
const app = express();
const fs = require("fs");

// Middleware function to log request details

const requestLogger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
}
app.use(requestLogger);

// Middleware function to check for authentication
const authenticate = (req, res, next) => {
    // Example authentication logic (replace with actual authentication)
    const isAuthenticated = true; // Replace with actual authentication check
    if (isAuthenticated) {
        next(); // Proceed to the next middleware or route handler
    } else {
        res.status(401).send("Unauthorized");
    }
}
app.use(authenticate);

const viewUser = (req, res, next) => {
fs.appendFile("log.txt",`\n ${Date.now()} ${req.url} ${req.method}`, (err, data) => {
    if (err) {
        res.status(500).send("Error reading file");
    } else {
        console.log(data);
        next();
    }
});
}
app.use(viewUser);
app.get("/", (req, res)=>{
    res.send("Hello, World!");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});