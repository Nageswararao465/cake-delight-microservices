require("dotenv").config();


console.log("Catalog URL:", process.env.CATALOG_SERVICE_URL);
console.log("Order URL:", process.env.ORDER_SERVICE_URL);
console.log("Notification URL:", process.env.NOTIFICATION_SERVICE_URL);
console.log("Rating URL:", process.env.RATING_SERVICE_URL);


const app = require("./app");

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {

    console.log(
        `API Gateway is running on port ${PORT}`
    );

});