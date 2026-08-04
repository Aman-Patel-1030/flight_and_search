"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repository/index");
const helper_1 = require("../utils/helper");
class FlightServices {
    airplaneRepository;
    flightRepository;
    constructor() {
        this.airplaneRepository = new index_1.AirplaneRepository();
        this.flightRepository = new index_1.FlightRepository();
    }
    async createFlight(data) {
        try {
            if (!(0, helper_1.compareTime)(data.arrivalTime, data.departureTime)) {
                console.log("Time Error");
                throw { error: "Arrival time can be less than departure time" };
            }
            const airplane = await this.airplaneRepository.getAirplane(data.airplaneId);
            if (!airplane) {
                throw { error: "Airplane not found" };
            }
            return await this.flightRepository.createFlight({
                ...data,
                arrivalTime: new Date(data.arrivalTime),
                departureTime: new Date(data.departureTime),
                totalSeat: airplane.capacity,
            });
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async getAllFlights(data) {
        try {
            return await this.flightRepository.getAllFlights(data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async getFlight(flightId) {
        try {
            return await this.flightRepository.getFlight(flightId);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
    async updateFlight(flightId, data) {
        try {
            return await this.flightRepository.updateFlight(flightId, data);
        }
        catch (error) {
            console.log("There is something wrong in service layer");
            throw { error };
        }
    }
}
exports.default = FlightServices;
