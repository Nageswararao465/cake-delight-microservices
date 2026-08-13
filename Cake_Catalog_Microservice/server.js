require("dotenv").config();

const app = require("./app"); 
const connectDB = require("./config/db");

const PORT = process.env.PORT || 9001;

connectDB();

app.listen(PORT, () => {
    console.log(`Cake catalog API is running on port ${PORT}`);
})