require("dotenv").config();

const app = require("./app");

const connectDB = require("./config/db");

const {
    connectRabbitMQ
} = require("./config/rabbitmq");


const PORT = process.env.PORT || 9002;


const startServer = async () => {

    try {

        await connectDB();

        await connectRabbitMQ();

        app.listen(PORT, () => {

            console.log(
                `Order Service is running on port ${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "Failed to start Order Service:",
            error.message
        );

        process.exit(1);
    }
};


startServer();