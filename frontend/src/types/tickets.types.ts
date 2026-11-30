export interface Ticket {
  customerId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  //   assignedUserId?: number | null;
}

export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

// The API returns a nested structure for tickets, with the customer and assigned user embedded.
// This is what the API returns, and we can use this to display the data in the grid.
export interface TicketRecord {
  id: number;
  title: string;
  description: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  customerId: number;
  assignedToUser: number | null;
  createdAt: string;
  updatedAt: string;
  customer?: {
    id: number;
    companyName: string;
    contactName: string;
    email: string;
  };
  assignedUser?: {
    id: number;
    name: string;
    email: string;
    role: string;
  } | null;
}

// What one row in the grid looks like (flat, no nesting)
export interface TicketRow {
  id: number;
  customerId: number;
  title: string;
  description: string;
  companyName: string;
  contactName: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: string;
}
