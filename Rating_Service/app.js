const express = require("express");

const ratingRoutes =
    require("./routes/rating.routes");

const app = express();

app.use(express.json());


// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "Rating Service",
        status: "UP"
    });
});


// Rating routes
app.use(
    "/api/ratings",
    ratingRoutes
);


module.exports = app;