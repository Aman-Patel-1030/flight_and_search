"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repository/index");
class CityServices {
    cityRepository;
    constructor() {
        this.cityRepository = new index_1.CityRepository();
    }
    async createCity(data) {
        try {
            return await this.cityRepository.createCity(data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async deleteCity(cityId) {
        try {
            return await this.cityRepository.deleteCity(cityId);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async updateCity(cityId, data) {
        try {
            return await this.cityRepository.updateCity(cityId, data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async getCity(cityId) {
        try {
            return await this.cityRepository.getCity(cityId);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async getAllCities(filter) {
        try {
            return await this.cityRepository.getAllCities({ name: filter.name });
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async createManyCities(data) {
        try {
            return await this.cityRepository.createManyCities(data);
        }
        catch (error) {
            console.log("There is something error in Service repository");
            throw { error };
        }
    }
}
exports.default = CityServices;
