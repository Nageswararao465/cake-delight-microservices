require("dotenv").config();

const app = require("./app");

const connectDB =
    require("./config/dbconnection");

const PORT =
    process.env.PORT || 9004;


const startServer = async () => {
    try {

        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `Rating Service is running on port ${PORT}`
            );
        });

    } catch (error) {

        console.error(
            "Rating Service startup failed:",
            error.message
        );

        process.exit(1);
    }
};


startServer();