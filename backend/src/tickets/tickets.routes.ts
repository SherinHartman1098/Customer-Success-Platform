import { Router } from "express";
import {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  updateTicketStatus,
} from "./tickets.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/createTicket", authMiddleware, createTicket);
router.get("/getAllTickets", authMiddleware, getAllTickets);
router.get("/getTicketById/:ticketId", authMiddleware, getTicketById);
router.patch(
  "/updateTicketStatus/:ticketId",
  authMiddleware,
  updateTicketStatus,
);
router.put("/updateTicket/:ticketId", authMiddleware, updateTicket);
export default router;
