const express = require("express");
const fs = require("fs");
const morgan = require("morgan");

const app = express();

const accessLogStream = fs.createWriteStream("access.log", {
    flags: "a"
});

app.use(morgan("combined", {
    stream: accessLogStream
}));

app.use((req, res, next) => {
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Time:", new Date().toLocaleString());
    next();
});

app.get("/", (req, res) => {
    return res.send("Welcome to Node.js Server");
});

app.get("/about", (req, res) => {
    return res.send("About Page");
});

app.get("/contact", (req, res) => {
    return res.send("Contact Page");
});

app.post("/users", (req, res) => {

    fs.appendFile("users.txt", "sampleUser\n", (err) => {

        if (err) {
            return res.send("Error adding user");
        }

        return res.send("User Added Successfully");
    });

});

app.get("/users", (req, res) => {

    fs.readFile("users.txt", "utf8", (err, data) => {

        if (err) {
            return res.send("Error reading file");
        }

        return res.send(data);
    });

});

app.use((req, res) => {
    return res.status(404).send("404 Page Not Found");
});

app.listen(3000, () => {
    console.log("Server Started on Port 3000");
});