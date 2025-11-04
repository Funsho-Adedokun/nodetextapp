const Mocean = require("mocean-sdk");

//Initialize Mocean
const mocean = Mocean.create({
  apiKey: "YOUR_MOCEAN_API_KEY",
  apiSecret: "YOUR_MOCEAN_API_SECRET",
});

app.post("/", (req, res) => {
  const number = req.body.number;
  const text = req.body.text;

  mocean
    .sms()
    .send({
      from: "MoceanAPI",
      to: number,
      text: text,
    })
    .then((response) => {
      console.log("Mocean API response", response);
      res.json({ success: true, message: "Message sent successfully!" });
    })
    .catch((error) => {
      console.error("Error sending SMS:", error);
      res
        .status(500)
        .json({ success: false, message: "Failed to send message." });
    });
});
