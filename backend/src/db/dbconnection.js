const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connection to DB successful');
    }catch(err){
        next();
    }
}

module.exports = connectDB;