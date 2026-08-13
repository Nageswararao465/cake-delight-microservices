const mongoose = require("mongoose");

const basketItemSchema = new mongoose.Schema(
    {
        cakeId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        }
    },
    {
        _id: false
    }
);


const basketSchema = new mongoose.Schema(
    {
        customerId: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        items: {
            type: [basketItemSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);


const Basket = mongoose.model("Basket", basketSchema);

module.exports = Basket;