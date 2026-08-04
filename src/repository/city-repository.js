"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
class CityRepository {
    async createCity(data) {
        try {
            return await prisma_1.default.city.create({ data });
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
    async deleteCity(cityId) {
        try {
            await prisma_1.default.city.delete({ where: { id: cityId } });
            return true;
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
    async updateCity(cityId, data) {
        try {
            return await prisma_1.default.city.update({
                where: { id: cityId },
                data: { name: data.name },
            });
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
    async getCity(cityId) {
        try {
            return await prisma_1.default.city.findUnique({ where: { id: cityId } });
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
    async getAllCities(filter) {
        try {
            if (filter.name) {
                return await prisma_1.default.city.findMany({
                    where: {
                        name: { startsWith: filter.name },
                    },
                });
            }
            return await prisma_1.default.city.findMany();
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
    async createManyCities(data) {
        try {
            return await prisma_1.default.city.createMany({ data });
        }
        catch (error) {
            console.log("There is something error in city repository");
            throw { error };
        }
    }
}
exports.default = CityRepository;
