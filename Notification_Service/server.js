require("dotenv").config();

const mongoose = require("mongoose");

const app = require("./app");

const {
    connectRabbitMQ
} = require("./config/rabbitmq");

const {
    processOrderCompleted
} = require("./services/notification.service");

const PORT = process.env.PORT || 9003;


const startServer = async () => {
    try {

        // Connect MongoDB
        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            "Notification MongoDB connected"
        );


        // Connect RabbitMQ and start consuming
        await connectRabbitMQ(
            processOrderCompleted
        );


        // Start HTTP server
        app.listen(PORT, () => {
            console.log(
                `Notification Service is running on port ${PORT}`
            );
        });

    } catch (error) {

        console.error(
            "Notification Service startup failed:",
            error.message
        );

        process.exit(1);
    }
};


startServer();