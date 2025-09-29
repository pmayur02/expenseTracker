const userService = require("../service/user")

module.exports.getAllUsers = async(req, res,next)=>{
    try {
        let result = await userService.getAllUsers(req);
       return res.json(result);
    } catch (error) {
        next(error)
    }
}

module.exports.getUser = async(req, res,next)=>{
    try {
        let result = await userService.getUser(req);
        return res.json(result);
    } catch (error) {
        next(error)
    }
}

module.exports.registerUser = async(req, res,next)=>{
    try {
        const payload = req.body;
        
        let result = await userService.registerUser(payload);
        return res.json(result);
    } catch (error) {
        next(error)
    }
}

module.exports.updateUser = async(req, res,next)=>{
    try {
        const payload = {...req.params,...req.body}; 
        let result = await userService.updateUser(payload);
        return res.json(result);
    } catch (error) {
        next(error)
    }
}

module.exports.deleteUser = async(req, res,next)=>{
    try {
        const payload = {...req.params}; 
        let result = await userService.deleteUser(payload);
        return res.json(result);
    } catch (error) {
        next(error)
    }
}

module.exports.login = async(req, res,next)=>{
    try {
        const payload = req.body;
        let result = await userService.login(payload);
        return res.json(result);
    } catch (error) {
        next(error)
    }
}


