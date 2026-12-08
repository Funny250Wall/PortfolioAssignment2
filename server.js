//import express from "express";
//var express = require("express");
//var app = express();
import mongoose from 'mongoose'
import config from './config/config.js'
import app from './server/express.js'
import router from './server/assets-router.js'
import contactRoutes from './server/routes/contact.routes.js'
import projectRoutes from './server/routes/project.routes.js'
import educationRoutes from './server/routes/education.routes.js'
import userRoutes from './server/routes/user.routes.js'
import authRoutes from './server/routes/auth.routes.js'


app.use("/src", router);
app.use('/', contactRoutes)
app.use('/', projectRoutes)
app.use('/', educationRoutes)
app.use('/', userRoutes)
app.use('/', authRoutes)
app.get("/", function (req, res) {
    res.send("Welcome to my Portfolio :)");
});
console.log("MongoDB URI loaded:", config.mongoUri.startsWith("mongodb+srv://"));
mongoose.connect(config.mongoUri)
console.log("Mongoose Connected!")
app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});

//module.exports = app;
export default app;