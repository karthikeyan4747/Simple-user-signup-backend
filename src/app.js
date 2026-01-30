const express = require("express");
const app = express();

app.use(express.json()); 


const authroutes = require("./routes/auth_router");

app.use("/auth",authroutes);

app.get("/", (req, res) => {
  res.send("Aut system is running");
});

module.exports = app;
