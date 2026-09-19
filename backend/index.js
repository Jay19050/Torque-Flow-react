const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");

const app = express();

async function db_connect() {
    await mongoose.connect("mongodb://localhost:27017/", {
        dbName: "Torque_Flow"
    })
    console.log("Database Connected Successfully");
}

db_connect().catch((err) => {
    console.log("Error In Connection: ", err);
})

const Admin = require("./db/admin");
const User = require("./db/user");
const Center = require("./db/service_center");
const Type = require("./db/type");
const Booking = require("./db/booking");


app.use(cors());
app.use(express.json());
app.use(express.urlencoded(({ extended: false })));
app.use("/type_img", express.static(path.join(__dirname, "public/type_img")));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "public/type_img"));
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, "TI" + Date.now() + ext);
    }
});
const upload = multer({ storage });




app.get("/", function (req, res) {
    res.send("Hello")
})

app.post("/user_regis", async function (req, res) {

    const result = await User.find({ email_id: req.body.email });

    if (result.length == 0) {

        const result2 = await User.find()
            .sort({ user_id: -1 })
            .limit(1);

        let oid = 0;

        if (result2.length == 0) {
            oid = 1;
        }
        else {
            oid = parseInt(result2[0].user_id) + 1;
        }

        let ob1 = new User({
            user_id: oid,
            user_name: req.body.name,
            address: req.body.add,
            city: req.body.city,
            mobile_no: req.body.mno,
            email_id: req.body.email,
            pwd: req.body.pwd
        });

        let result3 = await ob1.save();

        console.log("Saved User:", result3);

        res.send(result3);
    }
    else {
        res.send({
            message: "Email Id Already Exists"
        });
    }
});

app.post("/user_login", async function (req, res) {
    let result = await Admin.findOne({ email_id: req.body.email, pwd: req.body.pwd });
    if (result) {
        res.send(result);
    }
    else {
        let result2 = await Center.findOne({ email_id: req.body.email, pwd: req.body.pwd });
        if (result2) {
            res.send(result2);
        }
        else {
            let result3 = await User.findOne({ email_id: req.body.email, pwd: req.body.pwd });
            if (result3) {
                res.send(result3);
            }
            else {
                res.send({"message":"Check Your Email Id or password"})
            }
        }
    }
})

app.post("/service_center_regis", async function (req, res) {

    const result = await Center.find({ email_id: req.body.email });

    if (result.length == 0) {

        const result2 = await Center.find()
            .sort({ center_id: -1 })
            .limit(1);

        let cid = 0;

        if (result2.length == 0) {
            cid = 1;
        }
        else {
            cid = parseInt(result2[0].center_id) + 1;
        }

        let ob1 = new Center({
            center_id: cid,
            center_name: req.body.name,
            address: req.body.add,
            city: req.body.city,
            mobile_no: req.body.mno,
            email_id: req.body.email,
            pwd: req.body.pwd
        });

        let result3 = await ob1.save();

        console.log("Saved Service Center:", result3);

        res.send(result3);
    }
    else {
        res.send({
            message: "Email Id Already Exists"
        });
    }
});

app.post("/add_type", upload.single("imgpath"), async function (req, res) {

        const result2 = await Type.find()
            .sort({ type_id: -1 })
            .limit(1);

        let tid = 0;

        if (result2.length == 0) {
            tid = 1;
        }
        else {
            tid = parseInt(result2[0].type_id) + 1;
        }

        let ob1 = new Type({
            type_id: tid,
            service_type: req.body.type,
            description: req.body.desc,
            price: req.body.price,
            type_img: req.file ? req.file.filename : ""
        });

        let result3 = await ob1.save();

        console.log("Saved Service Type:", result3);

        res.send(result3);
    }
    
);

app.get("/fetch_type",async function(req,res){
    let result = await Type.find();
    res.send(result);
})

app.delete("/delete_type/:tid",async function(req,res){
    const result = await Type.deleteOne({type_id: parseInt(req.params.tid)});
    res.send(result);
})

app.get("/fetch_single_type/:tid",async function(req,res){
    let result = await Type.findOne({type_id: parseInt(req.params.tid)});
    res.send(result);
})

app.put("/update_type/:tid", upload.single("imgpath"), async function(req,res){
    const updateData = {
        service_type: req.body.type,
        description: req.body.desc,
        price: req.body.price
    };
    if (req.file) {
        updateData.type_img = req.file.filename;
    }
    const result = await Type.updateOne({type_id: parseInt(req.params.tid)},{$set: updateData});
    res.send(result);
})

app.get("/fetch_servicecenter",async function(req,res){
    let result = await Center.find();
    res.send(result);
})

app.get("/fetch_single_servicecenter/:cid",async function(req,res){
    let result = await Center.findOne({center_id: parseInt(req.params.cid)});
    res.send(result);
})

app.delete("/delete_center/:cid",async function(req,res){
    const result = await Center.deleteOne({center_id: parseInt(req.params.cid)});
    res.send(result);
})

app.post("/update_service_center",async function(req,res){
    const result = await Center.updateOne({center_id: parseInt(req.body.cid)},{$set: {center_name: req.body.name,address: req.body.add, city: req.body.city,mobile_no: req.body.mno,email_id: req.body.email,pwd: req.body.pwd}});
    res.send(result);
})

app.post("/user_book_service", async function (req, res) {
    const result2 = await Booking.find()
        .sort({ book_id: -1 })
        .limit(1);

    let bid = 0;

    if (result2.length == 0) {
        bid = 1;
    }
    else {
        bid = parseInt(result2[0].book_id) + 1;
    }

    let ob1 = new Booking({
        book_id: bid,
        book_date: new Date(),
        service_date: new Date(req.body.tdate),
        type_id: parseInt(req.body.tid),
        center_id: parseInt(req.body.cid),
        user_id: parseInt(req.body.userid),
        car_problem_description: req.body.problem,
        price: Number(req.body.price),
        book_status: 0
    });

    let result3 = await ob1.save();

    console.log("Saved Booking:", result3);

    res.send(result3);
})

app.get("/fetch_cust_wise_booking/:custid", async function (req, res) {
    let result = await Booking.find({ user_id: parseInt(req.params.custid) });
    res.send(result);
})

app.get("/fetch_all_user", async function (req, res) {
    let result = await User.find();
    res.send(result);
})

app.get("/fetch_all_booking", async function (req, res) {
    let result = await Booking.find();
    res.send(result);
})

app.get("/fetch_center_wise_booking/:centerid", async function (req, res) {
    let result = await Booking.find({ center_id: parseInt(req.params.centerid), book_status: 0 });
    res.send(result);
})

app.get("/fetch_center_wise_all_booking/:centerid", async function (req, res) {
    let result = await Booking.find({ center_id: parseInt(req.params.centerid) });
    res.send(result);
})

app.get("/fetch_center_wise_confirm_booking/:centerid", async function (req, res) {
    let result = await Booking.find({ center_id: parseInt(req.params.centerid), book_status: 1 });
    res.send(result);
})

app.get("/fetch_center_wise_notconfirm_booking/:centerid", async function (req, res) {
    let result = await Booking.find({ center_id: parseInt(req.params.centerid), book_status: 2 });
    res.send(result);
})

app.get("/fetch_center_wise_todays_booking/:centerid", async function (req, res) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    let result = await Booking.find({ center_id: parseInt(req.params.centerid), service_date: { $gte: start, $lt: end } });
    res.send(result);
})

app.post("/update_booking_status", async function (req, res) {
    const result = await Booking.updateOne({ book_id: parseInt(req.body.bid) }, { $set: { book_status: parseInt(req.body.status) } });
    res.send(result);
})

app.listen(5000, "localhost", function () {
    console.log("Server Started at Port 5000");
})