"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCustomerProfile = exports.updateCustomerProfile = exports.getCustomerProfile = exports.getAllCustomers = exports.createCustomer = void 0;
const customerService = __importStar(require("./customer.service"));
//controller function for creating a new customer
const createCustomer = async (req, res) => {
    try {
        const result = await customerService.createCustomer(req.body);
        return res.status(201).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.createCustomer = createCustomer;
//controller function for getting all customers
const getAllCustomers = async (re, res) => {
    try {
        const result = await customerService.getAllCustomers();
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.getAllCustomers = getAllCustomers;
//controller function for getting customer profile
const getCustomerProfile = async (req, res) => {
    try {
        const result = await customerService.getCustomerProfile(Number(req.params.customerId));
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
exports.getCustomerProfile = getCustomerProfile;
//controller function for updating customer profile
const updateCustomerProfile = async (req, res) => {
    try {
        const result = await customerService.updateCustomerProfile(Number(req.params.customerId), req.body);
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
exports.updateCustomerProfile = updateCustomerProfile;
//controller function for deleting customer profile
const deleteCustomerProfile = async (req, res) => {
    try {
        const result = await customerService.deleteCustomerProfile(Number(req.params.customerId));
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
exports.deleteCustomerProfile = deleteCustomerProfile;
