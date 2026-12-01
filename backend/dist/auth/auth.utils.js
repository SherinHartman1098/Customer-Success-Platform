"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const jwtSecret = process.env.JWT_SECRET;
const generateToken = (userId, email, role) => {
    if (!jwtSecret) {
        throw new Error("JWT secret is not defined");
    }
    return jsonwebtoken_1.default.sign({ userId, email, role }, jwtSecret, { expiresIn: "1h" });
};
exports.generateToken = generateToken;
