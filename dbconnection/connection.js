const mongoose = require("mongoose");


module.exports.createConnection = async(url)=>{
    try {
        await mongoose.connect(url)
    } catch (error) {
        throw new Error(error);
    }
}
