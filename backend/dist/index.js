"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const prisma_1 = require("./lib/prisma");
const auth_routes_1 = __importDefault(require("./auth/auth.routes"));
// @ts-ignore: Missing type declarations for 'cors'
const cors_1 = __importDefault(require("cors"));
const customer_routes_1 = __importDefault(require("./customer/customer.routes"));
// @ts-ignore: Missing type declarations for 'cookie-parser'
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const tickets_routes_1 = __importDefault(require("./tickets/tickets.routes"));
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 3000;
//CORS configuration to allow requests from the frontend
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
app.use(express_1.default.json()); //Parse JSON bodies
app.use((0, cookie_parser_1.default)());
app.use("/api/auth", auth_routes_1.default); // Use auth routes
app.use("/api/customer", customer_routes_1.default); // Use customer routes
app.use("/api/tickets", tickets_routes_1.default); // Use tickets routes
//Health check for Database connection and server
async function startServer() {
    try {
        await prisma_1.prisma.$connect(); // Connect to the database
        console.log("Connected to the database successfully!");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to connect to the database:", error);
    }
}
startServer();
