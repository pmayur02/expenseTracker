const jwt = require("jsonwebtoken");
const config = require("../config.json");
const { HTTP_400 } = require("../utilities/constants");

module.exports.authenticate = async(req,res,next)=>{
    try {
        let token = req.headers.authorization;
        token = token.split(" ")[1];
        const userDetails = jwt.verify(token,config.secretKey.secretKeys);
        if(!userDetails || Object.keys(userDetails).length ==0) return {status:HTTP_400, message:"Please Loggin to uset this operation."}

        req.user = userDetails;
        next()
    } catch (error) {
        throw new Error(error);
    }
}