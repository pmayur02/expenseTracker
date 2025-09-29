const express = require("express");
const config = Object.assign({},require("./config.json"));
const {createConnection} = require("./dbconnection/connection")
const route = require("./routes/index");
const mongoose = require("mongoose");
const {userModel} = require("./model/user")


const app = express();
createConnection(config.database.url)
app.use(express.urlencoded({extended:false}));
app.use(express.json())
app.use("/",route);



app.listen(config.server.port,()=>{
    console.log("running on 9000");
    
})