const mongoose = require("mongoose");
const {expenseModel} = require("../model/expenses");
const { HTTP_404, NOT_FOUND, DATA_FOUND, HTTP_400, HTTP_200 } = require("../utilities/constants");

module.exports.getExpenses = async(req,res)=>{
    try {
        const {userId} = req.user;

        const expenseList = await expenseModel.find({userId:Object(userId)});
        if(expenseList?.length ==0 ) return {status:HTTP_404, message:NOT_FOUND};
        return {status:HTTP_200, message:DATA_FOUND, data:expenseList};
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.createExpense = async(payload)=>{
    try {
        const {expenseType,amount,expenseDetail,description,userId} = payload;
        if(!expenseType || !expenseDetail || !amount || !description || !userId){
            return {status:HTTP_400 , message:"All Fields Required"}
        };

        const records = await expenseModel.insertOne({expenseType,amount,expenseDetail,description,userId});
        if(!records.id) return{status:HTTP_400, message: "Failed to create Expense!"}

        return{status:HTTP_200, message: "Expense Created Successfully!"}

    } catch (error) {
        throw new Error(error);
    }
}

module.exports.deleteExpense = async(req)=>{
    try {
        const {id} = req.params;
        if(!id){
            return {status:HTTP_400 , message:"Required Id"}
        };

        const deletedRecord = await expenseModel.findOneAndDelete({_id:Object(id)},
        {expenseType,amount,expenseDetail,description});
        
        if(!updatedRecord) return{status:HTTP_400, message: "Failed to update Expense!"}

        return{status:HTTP_200, message: "Expense updated Successfully!"}

    } catch (error) {
        throw new Error(error);
    }
}

module.exports.totalAmount = async(req)=>{
    try {
        const {userId} = req.user;
        const resObj = {
            status:200,
            message:"",
            total:0
        }
        let sum =0;
        if(!userId){
            return {status:HTTP_400 , message:"Required userId"}
        };

        const getAllExpenses = await expenseModel.find({userId:Object(userId)});
        if(getAllExpenses?.length ==0){
            resObj.message = "No Expenses found";
            return resObj;
        }
        
       getAllExpenses.forEach((value)=>{
            sum = sum + value.amount;
        })
        resObj.total = sum;
        resObj.message = "Expenses found";

        return resObj

    } catch (error) {
        throw new Error(error);
    }
}