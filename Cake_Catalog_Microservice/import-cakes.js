const fs = require("fs");

const cakes = JSON.parse(
    fs.readFileSync("../cakes_export.json", "utf8")
);

const script = `
const cakes = ${JSON.stringify(cakes, null, 2)};

const result = db.cakes.insertMany(cakes);

print("Imported cakes: " + result.insertedIds.length);
`;

fs.writeFileSync(
    "../import-cakes-mongo.js",
    script
);

console.log(`Prepared ${cakes.length} cakes for MongoDB import.`);
console.log("Created: import-cakes-mongo.js");