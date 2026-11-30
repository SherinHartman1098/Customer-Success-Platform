import { useEffect, useState } from "react";
import { api } from "../../lib/axios";
import type { Ticket } from "../../types/tickets.types";
import { useNotification } from "../../context/NotificationContext";

export const useTicketList = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [formData, setFormData] = useState<Ticket>({
    customerId: "",
    title: "",
    description: "",
    priority: "MEDIUM",
    status: "OPEN",
  });
const statusOptions = [
    { value: "OPEN", label: "Open" },
    { value: "IN_PROGRESS", label: "In Progress" },
    { value: "RESOLVED", label: "Resolved" },
    { value: "CLOSED", label: "Closed" },
  ];
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredTickets = tickets.filter((ticket) => {
    const search = searchQuery.toLowerCase();
    return (
      ticket.title?.toLowerCase().includes(search) ||
      ticket.description?.toLowerCase().includes(search)
    );
  });

  const { notify } = useNotification();

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await api.get("/ticket/getAllTickets");
      console.log("Fetched tickets:", response.data);
      // notify(response.data.message, "success");
      setTickets(response.data);
    } catch (err: any) {
      // setError(err?.response?.data?.message || "Failed to fetch customers");
      notify(
        err?.response?.data?.message || "Failed to fetch customers",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTickets();
  }, []);

  const handleOpenFormDialog = () => {
    setDialogMode("add");
    setFormData({
      customerId: "",
      title: "",
      description: "",
      priority: "MEDIUM", // Default priority
      status: "OPEN", // Default status
    });
    setOpenFormDialog(true);
  };

  const handleOpenEditDialog = () => {
    if (!selectedTicket) return;
    console.log("Selected ticket for editing:", selectedTicket);
    setDialogMode("edit");
    setFormData(selectedTicket); //prepopulate the form
    setOpenFormDialog(true);
  };

  const handleCloseFormDialog = () => {
    setOpenFormDialog(false);
  };
  const handleFormDialogChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (data: Ticket) => {
    try {
      setLoading(true);
      if (dialogMode === "add") {
        const response = await api.post("/ticket/createTicket", data);
        notify(response.data.message, "success");
        console.log("Ticket created:", response.data);
        setTickets([...tickets, response.data.ticket]);
      } else if (dialogMode === "edit" && selectedTicket) {
        const ticketId =
          (selectedTicket as any).id ?? (selectedTicket as any).ticketId;
        console.log("Updating ticket with ID:", ticketId, "Data:", data);
        if (!ticketId) {
          // setError("Missing ticket identifier");
          notify("Missing ticket identifier", "error");
          return;
        }
        const response = await api.put(
          `/ticket/updateTicket/${ticketId}`,
          data,
        );
        notify(response.data.message, "success");
        console.log("Ticket updated:", response.data);
        setTickets(
          tickets.map((ticket) =>
            ((ticket as any).id ?? (ticket as any).ticketId) ===
            ticketId
              ? response.data.ticket
              : ticket,
          ),
        );
      }
      handleCloseFormDialog();
    } catch (err: any) {
      // setError(err?.response?.data?.message || "Failed to create customer");
      notify(
        err?.response?.data?.message || "Failed to create customer",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchTickets,
    tickets,
    statusOptions,
    loading,
    openFormDialog,
    setOpenFormDialog,
    handleOpenFormDialog,
    handleCloseFormDialog,
    formData,
    setFormData,
    handleFormDialogChange,
    handleFormSubmit,
    selectedTicket,
    setSelectedTicket,
    handleOpenEditDialog,
    dialogMode,
    searchQuery,
    setSearchQuery,
    filteredTickets,
  };
};
