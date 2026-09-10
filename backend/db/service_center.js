const mongoose = require("mongoose");

const centerSchema = new mongoose.Schema({
    center_id: Number,
    center_name: String,
    address: String,
    city: String,
    mobile_no: String,
    email_id: String,
    pwd: String
});


const Center = mongoose.model("service_center_detail",centerSchema,"service_center_detail");
module.exports = Center;