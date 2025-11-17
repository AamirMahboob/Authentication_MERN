const express = require('express');
const app = express();
const { config } = require('dotenv');
const connectDB = require("./config/db")
config();
connectDB()

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`Server is runing on ${PORT}`);
})




