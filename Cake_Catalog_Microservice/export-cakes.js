const mongoose = require("mongoose");
const fs = require("fs");

const MONGO_URI = "mongodb://127.0.0.1:27017/cake_catalog_db";

async function exportCakes() {
    try {
        await mongoose.connect(MONGO_URI);

        console.log("Connected to Windows MongoDB");

        const db = mongoose.connection.db;

        const cakes = await db.collection("cakes").find({}).toArray();

        console.log(`Found ${cakes.length} cakes`);

        fs.writeFileSync(
            "../cakes_export.json",
            JSON.stringify(cakes, null, 2)
        );

        console.log("Cakes exported successfully");
        console.log("File created: cakes_export.json");

        await mongoose.disconnect();
    } catch (error) {
        console.error("Export failed:", error);
        process.exit(1);
    }
}

exportCakes();