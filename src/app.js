const express = require("express");
const app = express();
const cors = require("cors");
const http = require("http");
const server = http.createServer(app);
const cookieParser = require("cookie-parser");
const { join } = require("path");
const { servicesVersion } = require("typescript");


//middleware

app.use(cors());
app.use(cookieParser());
app.use(express.json());


app.get("/test", (req, res) => {
  console.log("API hit");
  res.json({ message: "Working" });
});

app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/groups", require("./routes/group.routes"));
app.use("/api/parties", require("./routes/party.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));
app.use("/api/payments", require("./routes/payment.routes"));
app.use("/api/auctions", require("./routes/auction.routes"));


module.exports = server;