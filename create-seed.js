const fs = require("fs");

const cakes = JSON.parse(
    fs.readFileSync("./cakes_export.json", "utf8")
);

const documents = cakes.map((cake) => {
    const doc = { ...cake };

    // Convert string _id back to MongoDB ObjectId
    if (typeof doc._id === "string") {
        doc._id = `ObjectId("${doc._id}")`;
    }

    // Convert date strings back to MongoDB Date objects
    if (doc.createdAt) {
        doc.createdAt = `new Date("${doc.createdAt}")`;
    }

    if (doc.updatedAt) {
        doc.updatedAt = `new Date("${doc.updatedAt}")`;
    }

    return doc;
});

const documentStrings = documents.map((doc) => {
    let json = JSON.stringify(doc, null, 2);

    json = json.replace(
        /"_id": "ObjectId\("([^"]+)"\)"/,
        '"_id": ObjectId("$1")'
    );

    json = json.replace(
        /"createdAt": "new Date\("([^"]+)"\)"/,
        '"createdAt": new Date("$1")'
    );

    json = json.replace(
        /"updatedAt": "new Date\("([^"]+)"\)"/,
        '"updatedAt": new Date("$1")'
    );

    return json;
});

const seedScript = `
// Cake Delight MongoDB initialization

const database = db.getSiblingDB("cake_catalog_db");

database.cakes.insertMany([
${documentStrings.join(",\n")}
]);

print("Cake Catalog initialized with ${cakes.length} cakes.");
`;

fs.writeFileSync(
    "./mongo-init/cakes.js",
    seedScript,
    "utf8"
);

console.log(
    `Created mongo-init/cakes.js with ${cakes.length} cakes.`
);