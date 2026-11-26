const mongoose = require('mongoose');



const connectDB = async () => {
    await mongoose.connect(
    "mongodb+srv://sandeepgonda321_db_user:bhk6v5TKVDO7lc2h@devtinder.4zv2jdk.mongodb.net/"
  );
};

module.exports = connectDB;



