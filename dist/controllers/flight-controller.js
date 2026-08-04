"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../services/index");
const flightServices = new index_1.FlightServices();
const create = async (req, res) => {
    try {
        const flight = await flightServices.createFlight(req.body);
        return res.status(201).json({
            data: flight,
            success: true,
            message: "Flight created successfully",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to create a flight",
            err: error,
        });
    }
};
const parseOptionalNumber = (value) => {
    if (value === undefined || value === "") {
        return undefined;
    }
    const num = Number(value);
    return Number.isNaN(num) ? undefined : num;
};
const getAll = async (req, res) => {
    try {
        const flight = await flightServices.getAllFlights({
            arrivalAirportId: parseOptionalNumber(req.query.arrivalAirportId),
            departureAirportId: parseOptionalNumber(req.query.departureAirportId),
            minPrice: parseOptionalNumber(req.query.minPrice),
            maxPrice: parseOptionalNumber(req.query.maxPrice),
        });
        return res.status(201).json({
            data: flight,
            success: true,
            message: "Flight Fetched successfully",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to fetch a flight",
            err: error,
        });
    }
};
const get = async (req, res) => {
    try {
        const flight = await flightServices.getFlight(Number(req.params.id));
        return res.status(201).json({
            data: flight,
            success: true,
            message: "Flight Fetched successfully",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to fetch a flight",
            err: error,
        });
    }
};
const update = async (req, res) => {
    try {
        const response = await flightServices.updateFlight(Number(req.params.id), req.body);
        return res.status(200).json({
            data: response,
            success: true,
            message: "Flight updated successfully",
            err: {},
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Not able to update a flight",
            err: error,
        });
    }
};
exports.default = {
    create,
    getAll,
    get,
    update,
};
