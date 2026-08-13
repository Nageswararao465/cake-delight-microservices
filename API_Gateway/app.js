const express = require("express");
const cors = require("cors");

const gatewayRoutes =
    require("./routes/gateway.routes");

const app = express();


app.use(cors());

// Gateway health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "API Gateway",
        status: "UP"
    });
});





// Microservice routes
app.use("/", gatewayRoutes);




module.exports = app;