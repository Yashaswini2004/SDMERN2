const mongoose = require("mongoose");

const ConnectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/DigiShop");
        console.log("✅ MongoDB Connected Successfully");
    } catch (err) {
        console.log("❌ MongoDB Connection Failed");
        console.log(err.message);
        process.exit(1);
    }
};

module.exports = ConnectDB;