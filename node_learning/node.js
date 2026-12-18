const fs = require("fs");
var pbkdf2 = require('pbkdf2');
const crypto =  require("crypto");

process.env.UV_THREADPOOL_SIZE = 4; // change the thread pool size to execute 5-6 at a time

const start = new Date();
setTimeout(()=>{
    console.log("setTimeout fn 1");
},0)

fs.readFile("sample.txt", "utf-8" ,()=>{
    crypto.pbkdf2("password1", "salt1", 100000,1024, "sha512",()=>{
        console.log(` ${new Date() - start}ms password 1  done`)
    });
    crypto.pbkdf2("password1", "salt1", 100000,1024, "sha512",()=>{
        console.log(` ${new Date() - start}ms password 2  done`)
    });
    crypto.pbkdf2("password1", "salt1", 100000,1024, "sha512",()=>{
        console.log(` ${new Date() - start}ms password 3  done`)
    });
    crypto.pbkdf2("password1", "salt1", 100000,1024, "sha512",()=>{
        console.log(` ${new Date() - start}ms password  4 done`)
    });

    setTimeout(()=>{
        console.log("setTimeout fn 2");
    },0)
    console.log("io polling fucntion");
});

setImmediate(()=>{
    console.log("setImmediate function ");
})

console.log("top level code");