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
exports.updateTicket = exports.updateTicketStatus = exports.getTicketById = exports.getAllTickets = exports.createTicket = void 0;
const ticketService = __importStar(require("./tickets.service"));
//Controller function for creating a new ticket
const createTicket = async (req, res) => {
    try {
        const result = await ticketService.createTicket(req.body);
        return res.status(201).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.createTicket = createTicket;
//Controller function for getting all tickets
const getAllTickets = async (req, res) => {
    try {
        const result = await ticketService.getAllTickets();
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.getAllTickets = getAllTickets;
//Controller function for getting ticket by ID
const getTicketById = async (req, res) => {
    try {
        const result = await ticketService.getTicketById(Number(req.params.ticketId));
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.getTicketById = getTicketById;
//Controller function for updating status of a ticket
const updateTicketStatus = async (req, res) => {
    try {
        const result = await ticketService.updateTicketStatus(Number(req.params.ticketId), req.body.status);
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.updateTicketStatus = updateTicketStatus;
//Controller function for updating a ticket
const updateTicket = async (req, res) => {
    try {
        const result = await ticketService.updateTicket(Number(req.params.ticketId), req.body);
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
};
exports.updateTicket = updateTicket;
