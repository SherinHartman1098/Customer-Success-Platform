"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTicket = exports.updateTicketStatus = exports.getTicketById = exports.getAllTickets = exports.createTicket = void 0;
const client_1 = require("@prisma/client");
const prisma_js_1 = require("../lib/prisma.js");
//Create a new ticket
const createTicket = async (data) => {
    const { customerId, title, description, priority, status } = data;
    // Basic validation
    if (!customerId || !title || !description || !priority || !status) {
        throw new Error("Customer ID, title, description, priority, and status are required");
    }
    //Verify customer exists
    const customer = await prisma_js_1.prisma.customer.findUnique({
        where: { id: customerId, status: "ACTIVE" },
    });
    if (!customer) {
        throw new Error("Customer not found");
    }
    //Count active tickets per agent
    const workLoad = await prisma_js_1.prisma.ticket.groupBy({
        by: ["assignedToUser"],
        where: {
            assignedToUser: {
                not: null,
            },
            status: {
                in: ["OPEN", "IN_PROGRESS"],
            },
        },
        _count: {
            id: true,
        },
    });
    //Load balancing logic for assigning tickets to agents (least loaded agent)
    const agents = await prisma_js_1.prisma.user.findMany({
        where: { role: "AGENT" }, // get all agents
    });
    //Merge them
    const agentLoads = agents.map((agent) => {
        const load = workLoad.find((item) => item.assignedToUser === agent.id)?._count.id ?? 0;
        return { ...agent, load };
    });
    //sort agents by load
    agentLoads.sort((a, b) => a.load - b.load);
    const leastLoadedAgent = agentLoads[0];
    if (!leastLoadedAgent) {
        throw new Error("No agents available to assign the ticket");
    }
    // Create ticket
    const newTicket = await prisma_js_1.prisma.ticket.create({
        data: {
            customerId,
            title,
            description,
            priority: data.priority.toUpperCase(),
            status: data.status.toUpperCase(),
            assignedToUser: leastLoadedAgent.id,
        },
    });
    return {
        message: "Ticket created successfully",
        ticket: newTicket,
    };
};
exports.createTicket = createTicket;
//Get all tickets
const getAllTickets = async () => {
    const tickets = await prisma_js_1.prisma.ticket.findMany({
        include: {
            customer: {
                select: {
                    id: true,
                    companyName: true,
                    contactName: true,
                    email: true,
                },
            },
            assignedUser: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });
    return tickets;
};
exports.getAllTickets = getAllTickets;
//Get ticket by ID
const getTicketById = async (ticketId) => {
    const ticket = await prisma_js_1.prisma.ticket.findUnique({
        where: { id: ticketId },
        include: {
            customer: {
                select: {
                    id: true,
                    companyName: true,
                    contactName: true,
                    email: true,
                },
            },
            assignedUser: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                },
            },
        },
    });
    if (!ticket) {
        throw new Error("Ticket not found");
    }
    return ticket;
};
exports.getTicketById = getTicketById;
//Update ticket status
const updateTicketStatus = async (ticketId, status) => {
    const ticket = await prisma_js_1.prisma.ticket.findUnique({
        where: { id: ticketId },
    });
    if (!ticket) {
        throw new Error("Ticket not found");
    }
    // Validate status
    if (!Object.values(client_1.TicketStatus).includes(status.toUpperCase())) {
        throw new Error("Invalid status value");
    }
    const updatedTicket = await prisma_js_1.prisma.ticket.update({
        where: { id: ticketId },
        data: { status: status.toUpperCase() },
    });
    return {
        message: "Ticket status updated successfully",
        ticket: updatedTicket,
    };
};
exports.updateTicketStatus = updateTicketStatus;
//Update ticket Details
const updateTicket = async (ticketId, data) => {
    //scenarios: 1.does ticket exist?
    const ticket = await prisma_js_1.prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
        throw new Error("Ticket not found");
        return;
    }
    //2. Validate the enum values only if they were sent
    if (data.status && !Object.values(client_1.TicketStatus).includes(data.status)) {
        throw new Error("Invalid status value");
    }
    //3. Update only the allowed fields
    const updatedTicket = await prisma_js_1.prisma.ticket.update({
        where: { id: ticketId },
        data: {
            customerId: data.customerId ? Number(data.customerId) : undefined,
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: data.status,
        },
    });
    return {
        message: "Ticket updated successfully",
        ticket: updatedTicket,
    };
};
exports.updateTicket = updateTicket;
