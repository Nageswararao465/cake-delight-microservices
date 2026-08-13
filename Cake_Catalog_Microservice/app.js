const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cakeRoutes = require("./routes/cake.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "cake_catalog API is running",
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP"
    });
});


app.use("/api/cakes", cakeRoutes);

module.exports = app;