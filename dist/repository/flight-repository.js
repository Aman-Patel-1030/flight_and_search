"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _FlightRepository_instances, _FlightRepository_createFilter;
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
class FlightRepository {
    constructor() {
        _FlightRepository_instances.add(this);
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
            const filterObject = __classPrivateFieldGet(this, _FlightRepository_instances, "m", _FlightRepository_createFilter).call(this, filter);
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
_FlightRepository_instances = new WeakSet(), _FlightRepository_createFilter = function _FlightRepository_createFilter(data) {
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
};
exports.default = FlightRepository;
