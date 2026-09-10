const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    admin_id: Number,
    email_id: String,
    pwd: String
});

const Admin = mongoose.model("admin_detail",adminSchema,"admin_detail");
module.exports = Admin;