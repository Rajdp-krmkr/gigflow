"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
const connectDatabase = async () => {
    try {
        await mongoose_1.default.connect(env_1.env.mongoUri, {
            serverSelectionTimeoutMS: 5000
        });
        console.log("MongoDB connected successfully");
        return true;
    }
    catch (error) {
        console.error("MongoDB connection failed. Check MONGO_URI and make sure your Atlas IP is whitelisted or use a local MongoDB instance.", error instanceof Error ? error.message : error);
        return false;
    }
};
exports.connectDatabase = connectDatabase;
