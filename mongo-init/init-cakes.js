// Cake Delight MongoDB Seed Data
// Initializes the cake_catalog_db database with 21 cakes.

const database = db.getSiblingDB("cake_catalog_db");

// Clear existing cake data before seeding.
// This keeps the database consistent during project setup/demo.
database.cakes.deleteMany({});

database.cakes.insertMany([
    {
        name: "Chocolate Truffle",
        description: "Rich chocolate cake with chocolate ganache",
        category: "Birthday",
        price: 750,
        availability: true,
        imageReference: "chocolate-truffle.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Black Forest",
        description: "Classic chocolate cake with whipped cream and cherry filling",
        category: "Birthday",
        price: 650,
        availability: true,
        imageReference: "black-forest.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Red Velvet",
        description: "Soft red velvet sponge layered with smooth cream cheese frosting",
        category: "Anniversary",
        price: 850,
        availability: true,
        imageReference: "red-velvet.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Vanilla Dream",
        description: "Soft vanilla sponge cake with fresh cream and vanilla frosting",
        category: "Celebration",
        price: 550,
        availability: true,
        imageReference: "vanilla-dream.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Strawberry Delight",
        description: "Fresh strawberry cake with whipped cream and strawberry filling",
        category: "Celebration",
        price: 700,
        availability: true,
        imageReference: "strawberry-delight.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Butterscotch Crunch",
        description: "Butterscotch sponge cake topped with caramel and crunchy praline",
        category: "Birthday",
        price: 600,
        availability: false,
        imageReference: "butterscotch-crunch.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Ferrero Rocher Cake",
        description: "Chocolate sponge cake layered with hazelnut cream and Ferrero Rocher pieces",
        category: "Premium",
        price: 1200,
        availability: true,
        imageReference: "ferrero-rocher.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Mango Cream Cake",
        description: "Soft vanilla sponge filled with fresh mango cream and mango pieces",
        category: "Seasonal",
        price: 700,
        availability: true,
        imageReference: "mango-cream.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Pineapple Cake",
        description: "Classic pineapple sponge cake with fresh cream and pineapple chunks",
        category: "Celebration",
        price: 550,
        availability: true,
        imageReference: "pineapple.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "KitKat Chocolate Cake",
        description: "Chocolate cake covered with KitKat bars and chocolate candies",
        category: "Birthday",
        price: 950,
        availability: true,
        imageReference: "kitkat-chocolate.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Blueberry Cheesecake",
        description: "Creamy cheesecake topped with blueberry sauce and fresh blueberries",
        category: "Premium",
        price: 1100,
        availability: true,
        imageReference: "blueberry-cheesecake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Carrot Walnut Cake",
        description: "Moist carrot cake prepared with walnuts and cream cheese frosting",
        category: "Healthy",
        price: 800,
        availability: true,
        imageReference: "carrot-walnut.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Coffee Mocha Cake",
        description: "Coffee-flavored chocolate cake with mocha cream and chocolate topping",
        category: "Celebration",
        price: 750,
        availability: true,
        imageReference: "coffee-mocha.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Oreo Cream Cake",
        description: "Chocolate sponge cake layered with Oreo cream and crushed Oreo cookies",
        category: "Birthday",
        price: 850,
        availability: true,
        imageReference: "oreo-cream.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Rasmalai Cake",
        description: "Fusion cake combining soft sponge with rasmalai cream and saffron flavor",
        category: "Traditional",
        price: 900,
        availability: true,
        imageReference: "rasmalai-cake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Blackberry Cake",
        description: "Vanilla sponge cake layered with blackberry cream and fresh berries",
        category: "Premium",
        price: 1000,
        availability: false,
        imageReference: "blackberry-cake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Pistachio Cake",
        description: "Soft pistachio sponge with pistachio cream and roasted pistachio topping",
        category: "Premium",
        price: 1050,
        availability: true,
        imageReference: "pistachio-cake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Rainbow Cake",
        description: "Colorful layered sponge cake with vanilla cream frosting",
        category: "Kids",
        price: 900,
        availability: true,
        imageReference: "rainbow-cake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Red Velvet Heart Cake",
        description: "Heart-shaped red velvet cake with cream cheese frosting",
        category: "Anniversary",
        price: 1000,
        availability: true,
        imageReference: "red-velvet-heart.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Dry Fruit Cake",
        description: "Rich cake loaded with almonds, cashews, raisins and other dry fruits",
        category: "Traditional",
        price: 850,
        availability: true,
        imageReference: "dry-fruit-cake.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    },

    {
        name: "Belgian Chocolate Cake",
        description: "Premium chocolate cake prepared with Belgian chocolate and chocolate mousse",
        category: "Premium",
        price: 1400,
        availability: true,
        imageReference: "belgian-chocolate.jpg",
        createdAt: new Date(),
        updatedAt: new Date()
    }
]);

print("Cake Catalog initialized with 21 cakes.");