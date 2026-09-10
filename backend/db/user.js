const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    user_id: Number,
    user_name: String,
    address: String,
    city: String,
    mobile_no: String,
    email_id: String,
    pwd: String
});


const User = mongoose.model("user_detail",userSchema,"user_detail");
module.exports = User;