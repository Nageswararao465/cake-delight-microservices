const express = require("express");

const notificationRoutes =
    require("./routes/notification.routes");

const app = express();

app.use(express.json());


app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "Notification Service",
        status: "UP"
    });
});


app.use(
    "/api/notifications",
    notificationRoutes
);


module.exports = app;