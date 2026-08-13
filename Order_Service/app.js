const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const basketRoutes = require("./routes/basket.routes");
const errorHandler = require("./middlewares/errorHandler");
const orderRoutes = require("./routes/order.routes");


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));


app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Order Service Running"
    });

});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP"
    });
});


app.use("/api/basket", basketRoutes);
app.use("/api/order", orderRoutes);

// Error Handler must be AFTER routes
app.use(errorHandler);


module.exports = app;