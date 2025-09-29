const mongoose = require("mongoose");

const expenseSchema = mongoose.Schema({
    expenseType:{
        type:String,
        enum:["income","expense"],
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    expenseDetail:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},{timestamps : true})

module.exports.expenseModel = mongoose.model("expenses",expenseSchema);