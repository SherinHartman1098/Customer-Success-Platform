"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.login = exports.register = void 0;
const password_service_js_1 = require("./password.service.js");
// import { PrismaClient } from "@prisma/client";
const auth_utils_js_1 = require("./auth.utils.js");
const prisma_js_1 = require("../lib/prisma.js");
const client_1 = require("@prisma/client");
const register = async (data) => {
    const { username, email, password, role } = data;
    const normalizedRole = role.toUpperCase();
    if (!Object.values(client_1.UserRole).includes(normalizedRole)) {
        throw new Error("Invalid role");
    }
    // 1. basic validation
    if (!username || !email || !password) {
        throw new Error("Username, email, and password are required");
    }
    // 2. check existing user
    const existingUser = await prisma_js_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new Error("User already exists");
    }
    // 3. hash password
    // Hash the password before storing it
    const hashedPassword = await (0, password_service_js_1.hashPassword)(password);
    // 4. save user
    await prisma_js_1.prisma.user.create({
        data: {
            name: username,
            email,
            password: hashedPassword,
            role: normalizedRole,
        },
    });
    // 5. return response
    return {
        message: "User registered successfully",
        user: {
            username,
            email,
            //   password: hashedPassword, // In a real application, you would store this in the database
        },
    };
};
exports.register = register;
const login = async (data) => {
    const { email, password } = data;
    //basic validation
    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    //compare the provided password with the stored hash during registration
    const user = await prisma_js_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new Error("Invalid email or password");
    }
    const isPasswordValid = await (0, password_service_js_1.comparePassword)(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }
    const token = (0, auth_utils_js_1.generateToken)(user.id, user.email, user.role);
    return {
        message: "Login successful",
        token,
    };
};
exports.login = login;
//Get current user details
const getCurrentUser = async (userId) => {
    const user = await prisma_js_1.prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
        },
    });
    if (!user) {
        throw new Error("User not found");
    }
    else {
        return user;
    }
};
exports.getCurrentUser = getCurrentUser;
