const mongoose = require ('mongoose');









const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://chelsoncdy_db_user:l0WB9OuGy4RfzONL@cluster0.f8zrinj.mongodb.net/?appName=Cluster0")
    console.log("Database Connected");
}

module.exports = connectDB;