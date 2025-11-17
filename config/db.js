const mongoose = require("mongoose");
const { config } = require("dotenv");

config();

// const connectDb = mongoose.connect("mongodb+srv://amirmehboob16_db_user:<db_password>@cluster0.yjvt8kh.mongodb.net/?appName=Cluster0")

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.Mongo_URL);
    console.log("mongodb connected successfully");
  } catch (error) {
    console.error("MongoDB Connection Failed", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;