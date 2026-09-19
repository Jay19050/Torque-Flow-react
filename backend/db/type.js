const mongoose = require("mongoose");

const typeSchema = new mongoose.Schema({
    type_id: Number,
    service_type: String,
    description: String,
    price: String,
    type_img: String
});


const Type = mongoose.model("type_info",typeSchema,"type_info");
module.exports = Type;