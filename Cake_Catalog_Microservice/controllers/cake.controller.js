const cakeService = require('../services/cake.service');
const mongoose = require('mongoose');

const addCake = async (req, res) => {
    try{
        const cake = await cakeService.addCake(req.body);
        res.status(201).json({
            success: true,
            message: "Cake added successfully",
            data: cake
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }  
}

const getAllCakes = async (req, res, next) => {
    try {

        const result = await cakeService.getAllCakes(req.query);

        res.status(200).json({
            success: true,
            count: result.cakes.length,
            total: result.total,
            page: result.page,
            limit: result.limit,
            totalPages: result.totalPages,
            data: result.cakes
        });

    } catch (error) {
        next(error);
    }
};


const getCakeById = async (req, res, next) => {
    try {

        const cakeId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(cakeId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid cake ID"
            });
        }

        const cake = await cakeService.getCakeById(cakeId);

        if (!cake) {
            return res.status(404).json({
                success: false,
                message: "Cake not found"
            });
        }

        res.status(200).json({
            success: true,
            data: cake
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    addCake,
    getAllCakes,
    getCakeById
}