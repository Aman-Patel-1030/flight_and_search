"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
class AirplaneRepository {
    async getAirplane(airplaneId) {
        try {
            return await prisma_1.default.airplane.findUnique({ where: { id: airplaneId } });
        }
        catch (error) {
            console.log("There is something error in airplane repository");
            console.log(error);
            throw { error };
        }
    }
}
exports.default = AirplaneRepository;
