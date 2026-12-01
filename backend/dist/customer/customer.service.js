"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCustomerProfile = exports.updateCustomerProfile = exports.getCustomerProfile = exports.getAllCustomers = exports.createCustomer = void 0;
const prisma_js_1 = require("../lib/prisma.js");
const createCustomer = async (data) => {
    const { companyName, contactName, email, phone, industry, status } = data;
    // Basic validation
    if (!companyName || !contactName || !email) {
        throw new Error("Company name, contact name, and email are required");
    }
    //create customer
    const newCustomer = await prisma_js_1.prisma.customer.create({
        data: {
            companyName,
            contactName,
            email,
            phone,
            industry,
            status: status, // default to active if not provided
        },
    });
    // Return the created customer
    return {
        message: "Customer created successfully",
        customer: newCustomer,
    };
};
exports.createCustomer = createCustomer;
//Display all customers
const getAllCustomers = async () => {
    const customers = await prisma_js_1.prisma.customer.findMany({
        where: { status: "ACTIVE" },
    });
    return customers;
};
exports.getAllCustomers = getAllCustomers;
//Get customer profile
const getCustomerProfile = async (customerId) => {
    const customer = await prisma_js_1.prisma.customer.findUnique({
        where: { id: customerId },
    });
    if (!customer) {
        throw new Error("Customer not found");
    }
    return customer;
};
exports.getCustomerProfile = getCustomerProfile;
//Update customer profile
const updateCustomerProfile = async (customerId, data) => {
    const { companyName, contactName, email, phone, industry, status } = data;
    const customer = await prisma_js_1.prisma.customer.findUnique({
        where: { id: customerId },
    });
    if (!customer) {
        throw new Error("Customer not found");
    }
    const updatedCustomer = await prisma_js_1.prisma.customer.update({
        where: { id: customerId },
        data: {
            companyName,
            contactName,
            email,
            phone,
            industry,
            status: status, // Ensure correct type
        },
    });
    return {
        message: "Customer profile updated successfully",
        customer: updatedCustomer,
    };
};
exports.updateCustomerProfile = updateCustomerProfile;
//Delete customer profile (soft delete by setting status to INACTIVE)
const deleteCustomerProfile = async (customerId) => {
    const customer = await prisma_js_1.prisma.customer.findUnique({
        where: { id: customerId },
    });
    if (!customer) {
        throw new Error("Customer not found");
    }
    const deletedCustomer = await prisma_js_1.prisma.customer.update({
        where: { id: customerId },
        data: { status: "INACTIVE" },
    });
    return {
        message: "Customer profile deleted successfully",
        customer: deletedCustomer,
    };
};
exports.deleteCustomerProfile = deleteCustomerProfile;
