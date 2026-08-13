const amqp = require("amqplib");

const RABBITMQ_URL =
    process.env.RABBITMQ_URL || "amqp://localhost:5672";

const ORDER_COMPLETED_QUEUE = "order.completed";

let channel;
let connection;


const connectRabbitMQ = async () => {

    try {

        connection = await amqp.connect(RABBITMQ_URL);

        channel = await connection.createChannel();

        await channel.assertQueue(
            ORDER_COMPLETED_QUEUE,
            {
                durable: true
            }
        );

        console.log("RabbitMQ Connected Successfully");

    } catch (error) {

        console.error(
            "RabbitMQ Connection Failed:",
            error.message
        );

        throw error;
    }
};


const publishOrderCompleted = async (event) => {

    if (!channel) {
        throw new Error(
            "RabbitMQ channel is not initialized"
        );
    }

    channel.sendToQueue(
        ORDER_COMPLETED_QUEUE,
        Buffer.from(JSON.stringify(event)),
        {
            persistent: true,
            contentType: "application/json"
        }
    );

    console.log(
        `ORDER_COMPLETED event published for ${event.data.orderNumber}`
    );
};


module.exports = {
    connectRabbitMQ,
    publishOrderCompleted
};