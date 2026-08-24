const mongoose = require('mongoose');
const dns = require('dns');

// Force Node.js to use Google DNS to bypass local ISP/router DNS resolution issues
dns.setServers(['8.8.8.8', '8.8.4.4']);

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI);
        console.log("Connected to DB");
    } catch (err) {
        console.error("DB Connection Error:", err.message);
    }
}

module.exports = connectDB;