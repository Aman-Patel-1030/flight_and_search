"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../services/index");
const cityServices = new index_1.CityServices();
const create = async (req, res) => {
    try {
        const city = await cityServices.createCity(req.body);
        return res.status(201).json({
            data: city,
            success: true,
            message: "Successfully created a city",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to create a city",
            err: error,
        });
    }
};
const destroy = async (req, res) => {
    try {
        const response = await cityServices.deleteCity(Number(req.params.id));
        return res.status(200).json({
            data: response,
            success: true,
            message: "Successfully deleted a city",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to delete a city",
            err: error,
        });
    }
};
const update = async (req, res) => {
    try {
        const city = await cityServices.updateCity(Number(req.params.id), req.body);
        return res.status(201).json({
            data: city,
            success: true,
            message: "Successfully updated a city",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to update a city",
            err: error,
        });
    }
};
const get = async (req, res) => {
    try {
        const city = await cityServices.getCity(Number(req.params.id));
        if (city != null) {
            return res.status(201).json({
                data: city,
                success: true,
                message: "Successfully get a city",
            });
        }
        return res.status(404).json({
            data: city,
            success: true,
            message: "City not found",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to get a city",
            err: error,
        });
    }
};
const getAllCities = async (req, res) => {
    try {
        const cities = await cityServices.getAllCities(req.query);
        if (cities != null) {
            return res.status(201).json({
                data: cities,
                success: true,
                message: "Successfully get a city",
            });
        }
        return res.status(404).json({
            data: cities,
            success: false,
            message: "City not found",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to fetch all city",
            err: error,
        });
    }
};
const createManyCities = async (req, res) => {
    try {
        const cities = await cityServices.createManyCities(req.body);
        return res.status(201).json({
            data: cities,
            success: true,
            message: "Cities  Created successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to Create all the city",
            err: error,
        });
    }
};
exports.default = {
    create,
    destroy,
    update,
    get,
    getAllCities,
    createManyCities,
};
