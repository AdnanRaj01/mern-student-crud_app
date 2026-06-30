const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("your_mongodb_url")
.then(() => console.log("Database Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Backend Working");
});

app.use("/students", studentRoutes);

app.listen(PORT, () => {
    console.log("Server Running");
});