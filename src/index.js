// import required modules
const express = require("express");
require("dotenv").config();
// const cors = require("cors");
const connectDB = require("./config/mongo");

// create an express app
const app = express();
app.use(express.json());

// configure cors
// const corsOption = {
//     allowed
// };
// app.use(cors(corsOption));

app.get("/05_module_b", (req, res) => {
  res.send("Hello World!");
});

// import the routes
const evModelRoutes = require("./routes/evModelRoutes");
const manufacturerRoutes = require("./routes/manufacturerRoutes");
const userRouter = require("./routes/userRouter");

// use the routes
app.use("/05_module_b/models", evModelRoutes);
app.use("/05_module_b/manufacturers", manufacturerRoutes);
app.use("/05_module_b/", userRouter);

const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`server listening on port ${PORT}`);
    });
  } catch (error) {
    console.log("server failed to start", error);
  }
};
startServer();
