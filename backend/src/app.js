const express = require('express');
const connectDB = require("./config/database");
const app = express();

connectDB()
.then(()=> {
    console.log("Database connection establish...");
    app.listen(7777, () => {
    console.log("server is successfully listening 0n port 7777...");
});
})
.catch((err) => {
console.error("Database cannot be coonnected!!")
});


