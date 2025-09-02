const mongoose = require('mongoose');
const dotenv = require('dotenv').config();

const connectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log(`MongoDB connected: ${conn.connection.host, conn.connection.name}`);
    }   catch(err){   
        console.log(err);
        process.exit(1);
    }
};
module.exports = connectDB;