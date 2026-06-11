const mongoose = require("mongoose");
const express = require("express");
const app = express();
const port = 3000; 
const dotenv = require("dotenv").config();
const connectionString = process.env.CONNECT_STRING
mongoose
	.connect(connectionString)
	.then (() => console.log("Connected to Mongodb"))
	.catch((err) => console.log(err));
