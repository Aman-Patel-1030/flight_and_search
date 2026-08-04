"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
class AirportRepository {
    async createAirport(data) {
        try {
            return await prisma_1.default.airport.create({ data });
        }
        catch (error) {
            console.log("There is error in Repository Layer");
            throw { error };
        }
    }
    async deleteAirport(airportId) {
        try {
            await prisma_1.default.airport.delete({ where: { id: airportId } });
            return true;
        }
        catch (error) {
            console.log("There is error in Repository Layer");
            throw { error };
        }
    }
    async getAirport(airportId) {
        try {
            return await prisma_1.default.airport.findUnique({ where: { id: airportId } });
        }
        catch (error) {
            console.log("There is error in Repository Layer");
            throw { error };
        }
    }
    async updateAirport(airportId, data) {
        try {
            return await prisma_1.default.airport.update({
                where: { id: airportId },
                data,
            });
        }
        catch (error) {
            console.log("There is error in Repository Layer");
            throw { error };
        }
    }
    async getAllAirports(filter) {
        try {
            if (filter.name) {
                return await prisma_1.default.airport.findMany({
                    where: {
                        name: { startsWith: filter.name },
                    },
                });
            }
            return await prisma_1.default.airport.findMany();
        }
        catch (error) {
            console.log("There is error in Repository Layer");
            throw { error };
        }
    }
}
exports.default = AirportRepository;
