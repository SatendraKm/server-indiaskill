const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;
// const MONGO_DB_NAME = process.env.MONGO_DB_NAME;

const connectDB = async () => {
  try {
    // await mongoose.connect(MONGO_URI+"/"+MONGO_DB_NAME);
    await mongoose.connect(MONGO_URI);
    console.log("database connection successfull");
  } catch (error) {
    console.log("database failed to connect", error);
    process.exit(1);
  }
};

module.exports = connectDB;
