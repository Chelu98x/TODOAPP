const express = require('express');
const app = express();
const connectDB = require('./database/connection');
const dns = require ("dns")
dns.setServers(["8.8.8.8", "1.1.1.1"])
// Middleware to parse JSON bodies
app.use(express.json());






connectDB()





// Start the server
const port = 3000;
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})