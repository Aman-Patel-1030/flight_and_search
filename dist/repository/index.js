"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AirplaneRepository = exports.FlightRepository = exports.AirportRepository = exports.CityRepository = void 0;
const city_repository_1 = __importDefault(require("./city-repository"));
exports.CityRepository = city_repository_1.default;
const airport_repository_1 = __importDefault(require("./airport-repository"));
exports.AirportRepository = airport_repository_1.default;
const flight_repository_1 = __importDefault(require("./flight-repository"));
exports.FlightRepository = flight_repository_1.default;
const airplane_repository_1 = __importDefault(require("./airplane-repository"));
exports.AirplaneRepository = airplane_repository_1.default;
