const amqp = require("amqplib");

const RABBITMQ_URL =
    process.env.RABBITMQ_URL || "amqp://localhost:5672";

const ORDER_COMPLETED_QUEUE = "order.completed";

let connection;
let channel;

const connectRabbitMQ = async (messageHandler) => {
    try {
        connection = await amqp.connect(RABBITMQ_URL);

        channel = await connection.createChannel();

        await channel.assertQueue(
            ORDER_COMPLETED_QUEUE,
            {
                durable: true
            }
        );

        console.log(
            "Notification Service connected to RabbitMQ"
        );

        channel.consume(
            ORDER_COMPLETED_QUEUE,
            async (message) => {

                if (!message) {
                    return;
                }

                try {
                    const event = JSON.parse(
                        message.content.toString()
                    );

                    console.log(
                        "ORDER_COMPLETED event received:",
                        event.data.orderNumber
                    );

                    await messageHandler(event);

                    channel.ack(message);

                } catch (error) {

                    console.error(
                        "Error processing event:",
                        error.message
                    );

                    channel.nack(
                        message,
                        false,
                        false
                    );
                }
            }
        );

    } catch (error) {

        console.error(
            "RabbitMQ connection failed:",
            error.message
        );

        throw error;
    }
};

module.exports = {
    connectRabbitMQ
};