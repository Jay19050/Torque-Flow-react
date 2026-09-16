const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    book_id: Number,
    book_date: Date,
    service_date: Date,
    type_id: Number,
    center_id: Number,
    user_id: Number,
    car_problem_description: String,
    price: Number,
    book_status:Number
});


const Booking = mongoose.model("service_book_info",bookSchema);
module.exports = Booking;