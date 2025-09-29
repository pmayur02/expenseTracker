const expenseService = require("../service/expenses");

module.exports.getExpenses = async(req, res)=>{
    try {
        const result = await expenseService.getExpenses(req);
        return res.json(result);
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.createExpense = async(req, res)=>{
    try {
        const payload = {...req.user, ...req.body};
        const result = await expenseService.createExpense(payload);
        return res.json(result);
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.updateExpense = async(req, res)=>{
    try {
        const payload = {...req.user, ...req.body, ...req.params};
        const result = await expenseService.updateExpense(payload);
        return res.json(result);
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.deleteExpense = async(req, res)=>{
    try {
        
        const result = await expenseService.deleteExpense(req);
        return res.json(result);
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.totalAmount = async(req, res)=>{
    try {
        
        const result = await expenseService.totalAmount(req);
        return res.json(result);
    } catch (error) {
        throw new Error(error);
    }
}


