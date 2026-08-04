"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
class FlightRepository {
    #createFilter(data) {
        const filter = {};
        if (data.arrivalAirportId) {
            filter.arrivalAirportId = data.arrivalAirportId;
        }
        if (data.departureAirportId) {
            filter.departureAirportId = data.departureAirportId;
        }
        if (data.minPrice !== undefined && data.maxPrice !== undefined) {
            filter.price = { gte: data.minPrice, lte: data.maxPrice };
            return filter;
        }
        if (data.minPrice !== undefined) {
            filter.price = { gte: data.minPrice };
            return filter;
        }
        if (data.maxPrice !== undefined) {
            filter.price = { lte: data.maxPrice };
        }
        return filter;
    }
    async createFlight(data) {
        try {
            return await prisma_1.default.flight.create({ data });
        }
        catch (error) {
            console.log("There is something error in flight repository");
            console.log(error);
            throw { error };
        }
    }
    async getAllFlights(filter) {
        try {
            const filterObject = this.#createFilter(filter);
            return await prisma_1.default.flight.findMany({ where: filterObject });
        }
        catch (error) {
            console.log("There is something error in flight repository");
            console.log(error);
            throw { error };
        }
    }
    async getFlight(flightId) {
        try {
            return await prisma_1.default.flight.findUnique({ where: { id: flightId } });
        }
        catch (error) {
            console.log("There is something error in flight repository");
            console.log(error);
            throw { error };
        }
    }
    async updateFlight(flightId, data) {
        try {
            return await prisma_1.default.flight.update({
                where: { id: flightId },
                data,
            });
        }
        catch (error) {
            console.log("There is something error in flight repository");
            console.log(error);
            throw { error };
        }
    }
}
exports.default = FlightRepository;
