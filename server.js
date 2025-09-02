const express = require('express');
const dotenv = require('dotenv').config();
const app= express();
const errorHandler = require('./middleware/errorHandler');
const PORT= process.env.PORT || 3000;
const connectDB = require('./config/dbConnection');
connectDB(); // connect to database
//middleware
app.use(express.json());
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(errorHandler);
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})