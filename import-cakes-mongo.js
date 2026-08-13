
const cakes = [
  {
    "_id": "6a76ca62f6f521b48ec2bed3",
    "name": "Chocolate Truffle",
    "description": "Rich chocolate cake with chocolate ganache",
    "category": "Birthday",
    "price": 750,
    "availability": true,
    "imageReference": "chocolate-truffle.jpg",
    "createdAt": "2026-08-08T06:19:14.063Z",
    "updatedAt": "2026-08-08T06:19:14.063Z",
    "__v": 0
  },
  {
    "_id": "6a76cb00f6f521b48ec2bed4",
    "name": "Black Forest",
    "description": "Classic chocolate cake with whipped cream and cherry filling",
    "category": "Birthday",
    "price": 650,
    "availability": true,
    "imageReference": "black-forest.jpg",
    "createdAt": "2026-08-08T06:21:52.322Z",
    "updatedAt": "2026-08-08T06:21:52.322Z",
    "__v": 0
  },
  {
    "_id": "6a76cb0df6f521b48ec2bed5",
    "name": "Red Velvet",
    "description": "Soft red velvet sponge layered with smooth cream cheese frosting",
    "category": "Anniversary",
    "price": 850,
    "availability": true,
    "imageReference": "red-velvet.jpg",
    "createdAt": "2026-08-08T06:22:05.799Z",
    "updatedAt": "2026-08-08T06:22:05.799Z",
    "__v": 0
  },
  {
    "_id": "6a76cb19f6f521b48ec2bed6",
    "name": "Vanilla Dream",
    "description": "Soft vanilla sponge cake with fresh cream and vanilla frosting",
    "category": "Celebration",
    "price": 550,
    "availability": true,
    "imageReference": "vanilla-dream.jpg",
    "createdAt": "2026-08-08T06:22:17.973Z",
    "updatedAt": "2026-08-08T06:22:17.973Z",
    "__v": 0
  },
  {
    "_id": "6a76cb29f6f521b48ec2bed7",
    "name": "Strawberry Delight",
    "description": "Fresh strawberry cake with whipped cream and strawberry filling",
    "category": "Celebration",
    "price": 700,
    "availability": true,
    "imageReference": "strawberry-delight.jpg",
    "createdAt": "2026-08-08T06:22:33.869Z",
    "updatedAt": "2026-08-08T06:22:33.869Z",
    "__v": 0
  },
  {
    "_id": "6a76cb38f6f521b48ec2bed8",
    "name": "Butterscotch Crunch",
    "description": "Butterscotch sponge cake topped with caramel and crunchy praline",
    "category": "Birthday",
    "price": 600,
    "availability": false,
    "imageReference": "butterscotch-crunch.jpg",
    "createdAt": "2026-08-08T06:22:48.032Z",
    "updatedAt": "2026-08-08T06:22:48.032Z",
    "__v": 0
  },
  {
    "_id": "6a7732752aee76952efb5970",
    "name": "Ferrero Rocher Cake",
    "description": "Chocolate sponge cake layered with hazelnut cream and Ferrero Rocher pieces",
    "category": "Premium",
    "price": 1200,
    "availability": true,
    "imageReference": "ferrero-rocher.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5971",
    "name": "Mango Cream Cake",
    "description": "Soft vanilla sponge filled with fresh mango cream and mango pieces",
    "category": "Seasonal",
    "price": 700,
    "availability": true,
    "imageReference": "mango-cream.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5972",
    "name": "Pineapple Cake",
    "description": "Classic pineapple sponge cake with fresh cream and pineapple chunks",
    "category": "Celebration",
    "price": 550,
    "availability": true,
    "imageReference": "pineapple.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5973",
    "name": "KitKat Chocolate Cake",
    "description": "Chocolate cake covered with KitKat bars and chocolate candies",
    "category": "Birthday",
    "price": 950,
    "availability": true,
    "imageReference": "kitkat-chocolate.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5974",
    "name": "Blueberry Cheesecake",
    "description": "Creamy cheesecake topped with blueberry sauce and fresh blueberries",
    "category": "Premium",
    "price": 1100,
    "availability": true,
    "imageReference": "blueberry-cheesecake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5975",
    "name": "Carrot Walnut Cake",
    "description": "Moist carrot cake prepared with walnuts and cream cheese frosting",
    "category": "Healthy",
    "price": 800,
    "availability": true,
    "imageReference": "carrot-walnut.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5976",
    "name": "Coffee Mocha Cake",
    "description": "Coffee-flavored chocolate cake with mocha cream and chocolate topping",
    "category": "Celebration",
    "price": 750,
    "availability": true,
    "imageReference": "coffee-mocha.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5977",
    "name": "Oreo Cream Cake",
    "description": "Chocolate sponge cake layered with Oreo cream and crushed Oreo cookies",
    "category": "Birthday",
    "price": 850,
    "availability": true,
    "imageReference": "oreo-cream.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5978",
    "name": "Rasmalai Cake",
    "description": "Fusion cake combining soft sponge with rasmalai cream and saffron flavor",
    "category": "Traditional",
    "price": 900,
    "availability": true,
    "imageReference": "rasmalai-cake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb5979",
    "name": "Blackberry Cake",
    "description": "Vanilla sponge cake layered with blackberry cream and fresh berries",
    "category": "Premium",
    "price": 1000,
    "availability": false,
    "imageReference": "blackberry-cake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb597a",
    "name": "Pistachio Cake",
    "description": "Soft pistachio sponge with pistachio cream and roasted pistachio topping",
    "category": "Premium",
    "price": 1050,
    "availability": true,
    "imageReference": "pistachio-cake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb597b",
    "name": "Rainbow Cake",
    "description": "Colorful layered sponge cake with vanilla cream frosting",
    "category": "Kids",
    "price": 900,
    "availability": true,
    "imageReference": "rainbow-cake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb597c",
    "name": "Red Velvet Heart Cake",
    "description": "Heart-shaped red velvet cake with cream cheese frosting",
    "category": "Anniversary",
    "price": 1000,
    "availability": true,
    "imageReference": "red-velvet-heart.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb597d",
    "name": "Dry Fruit Cake",
    "description": "Rich cake loaded with almonds, cashews, raisins and other dry fruits",
    "category": "Traditional",
    "price": 850,
    "availability": true,
    "imageReference": "dry-fruit-cake.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  },
  {
    "_id": "6a7732752aee76952efb597e",
    "name": "Belgian Chocolate Cake",
    "description": "Premium chocolate cake prepared with Belgian chocolate and chocolate mousse",
    "category": "Premium",
    "price": 1400,
    "availability": true,
    "imageReference": "belgian-chocolate.jpg",
    "createdAt": "2026-08-08T13:43:17.213Z",
    "updatedAt": "2026-08-08T13:43:17.213Z"
  }
];

const result = db.cakes.insertMany(cakes);

print("Imported cakes: " + result.insertedIds.length);
