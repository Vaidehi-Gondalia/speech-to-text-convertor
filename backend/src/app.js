const express = require("express");
const cors = require("cors");
const speechRoutes = require("./routes/speechRoutes");

const app = express();

app.use(cors());
app.use("/api/speech", speechRoutes);

module.exports = app;
