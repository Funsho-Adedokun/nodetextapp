const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const Mocean = require("mocean-sdk");
const socketio = require("socket.io");

//Init app
const app = express();

// Init Mocean
const mocean = Mocean.create({
  apiKey: "YOUR_MOCEAN_API_KEY",
  apiSecret: "YOUR_MOCEAN_API_SECRET",
});

//Template engine setup
app.set("view engine", "html");
app.engine("html", ejs.renderFile);

//Public folder setup
app.use(express.static(__dirname + "/public"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Body parser middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//Index route
app.get("/", (req, res) => {
  res.render("index");
});

//Catch form submit
app.post("/", (req, res) => {
  const { number, text } = req.body;

  // Send SMS via Mocean
  mocean
    .sms()
    .send({
      from: "MoceanAPI",
      to: number,
      text: text,
    })
    .then((response) => {
      console.log("Mocean API response:", response);

      // Emit response to all connected sockets
      io.emit("smsStatus", response);

      res.json({ success: true, message: "Message sent successfully!" });
    })
    .catch((error) => {
      console.error("Error sending SMS:", error);
      res
        .status(500)
        .json({ success: false, message: "Failed to send message." });
    });
});

//Define port
const port = 3000;

//Start server
const server = app.listen(port, () =>
  console.log(`Server started on port ${port}`)
);
