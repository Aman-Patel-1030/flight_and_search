"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repository/index");
class AirportServices {
    airportRepository;
    constructor() {
        this.airportRepository = new index_1.AirportRepository();
    }
    async create(data) {
        try {
            return await this.airportRepository.createAirport(data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async destroy(id) {
        try {
            return await this.airportRepository.deleteAirport(id);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async update(id, data) {
        try {
            return await this.airportRepository.updateAirport(id, data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async get(id) {
        try {
            return await this.airportRepository.getAirport(id);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async getAllAirports(filter) {
        try {
            return await this.airportRepository.getAllAirports({
                name: filter.name,
            });
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
}
exports.default = AirportServices;
