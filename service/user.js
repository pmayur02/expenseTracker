const {userModel} = require("../model/user");
const {NOT_FOUND,DATA_FOUND,HTTP_404,HTTP_200,HTTP_400,DATA_UPDATE,DATA_DELETE} = require("../utilities/constants");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../config.json")


module.exports.getAllUsers = async(req,res)=>{
    try {
        let users = await userModel.find();
        if(!users) return {status: HTTP_404, message:NOT_FOUND, data:[]}
        users = users.map(user=>({
            name:user.name,
            email:user.email
        }));
        return {status: HTTP_200, message:DATA_FOUND, data: users}
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.getUser = async(req,res)=>{
    try {
        let {id} = req.params;
        let users = await userModel.findOne({_id:Object(id)});
        if(!users) return {status: HTTP_404, message:NOT_FOUND, data:[]}
        return {status: HTTP_200, message:DATA_FOUND, data: users}
    } catch (error) {
        throw new Error(error);
    }
}

module.exports.registerUser = async(payload)=>{
    try {
        const {name,email,password} = payload;
        if(!name || !email || !password) return {status:HTTP_400, message: "All fields are required"}
        let newUser = await userModel.insertOne({
            name:name,
            email:email,
            password:password
        });

        return {status:HTTP_400, message: "User Registered successfully!",data:newUser}

    } catch (error) {
        throw new Error(error);
    }
}

module.exports.updateUser = async(payload)=>{
    try {
        const {id,name,email} = payload;
        
        if(!id) return {status:HTTP_400, message: "required id"};

        await userModel.findOneAndUpdate({_id:Object(id)},{
            name:name,
            email:email
        })
        return {status: HTTP_200, message:DATA_UPDATE}

    } catch (error) {
        throw new Error(error);
    }
}

module.exports.deleteUser = async(payload)=>{
    try {
        const {id} = payload;
        
        if(!id) return {status:HTTP_400, message: "required id"};

        await userModel.findOneAndDelete({_id:Object(id)})
        return {status: HTTP_200, message:DATA_DELETE}

    } catch (error) {
        throw new Error(error);
    }
}

module.exports.login = async(payload)=>{
    try {
        const {email,password} = payload;

        const userFound = await userModel.findOne({email:email});
        if(!userFound || Object.entries(userFound).length == 0){
            return {status:HTTP_404, message:NOT_FOUND};
        }

        const matchPassword = await bcrypt.compare(password,userFound.password);
        if(!matchPassword) return{status:400, message:"Invalid User Credentials"};

        const secretKey = config.secretKey.secretKeys
        const token = await jwt.sign({userId: userFound._id,name:userFound.name, email:userFound.email},secretKey,{expiresIn:"1d"});

        return {status:200, message:"Logged in successful", data:token}


    } catch (error) {
        throw new Error(error);
    }
}

