import { useEffect, useState } from "react";
import { api } from "../../lib/axios";
import type {
  Ticket,
  TicketRecord,
  TicketRow,
} from "../../types/tickets.types";
import type { CustomerOption } from "../../types/customer.types";
import { useNotification } from "../../context/NotificationContext";

export const useTicketList = () => {
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  // const [error, setError] = useState("");
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [formData, setFormData] = useState<Ticket>({
    customerId: 0,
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
  const priorityOptions = [
    { value: "LOW", label: "Low" },
    { value: "MEDIUM", label: "Medium" },
    { value: "HIGH", label: "High" },
    { value: "URGENT", label: "Urgent" },
  ];
  const customerOptions = customers.map((customer) => ({
    value: String(customer.id),
    label: customer.companyName,
  }));
  const selectedCustomer = customers.find((c) => c.id === formData.customerId);
  const [selectedTicket, setSelectedTicket] = useState<TicketRow | null>(null);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");

  const [searchQuery, setSearchQuery] = useState("");

  // 1. Turn API records into flat grid rows (one place for this logic)
  const rows: TicketRow[] = tickets.map((t) => ({
    id: t.id,
    customerId: t.customerId,
    title: t.title,
    description: t.description ?? "",
    companyName: t.customer?.companyName ?? "",
    contactName: t.customer?.contactName ?? "",
    priority: t.priority,
    status: t.status,
    assignedTo: t.assignedUser?.name ?? "Unassigned",
  }));

  // 2. Search on the flat rows
  const filteredRows = rows.filter((row) => {
    const search = searchQuery.toLowerCase();
    return (
      row.title.toLowerCase().includes(search) ||
      row.companyName.toLowerCase().includes(search) ||
      row.contactName.toLowerCase().includes(search)
    );
  });
  const { notify } = useNotification();

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tickets/getAllTickets");
      console.log("Fetched tickets:", response.data);
      // notify(response.data.message, "success");
      setTickets(response.data);
    } catch (err: any) {
      // setError(err?.response?.data?.message || "Failed to fetch customers");
      notify(
        err?.response?.data?.message || "Failed to fetch tickets",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/customer/getAllCustomers");
      setCustomers(response.data);
    } catch (err: any) {
      notify(
        err?.response?.data?.message || "Failed to fetch customers",
        "error",
      );
    }
  };
  useEffect(() => {
    fetchTickets();
    fetchCustomers();
  }, []);

  const handleOpenFormDialog = () => {
    setDialogMode("add");
    setFormData({
      customerId: 0,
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
    setFormData({
      customerId: selectedTicket.customerId,
      title: selectedTicket.title,
      description: selectedTicket.description,
      priority: selectedTicket.priority,
      status: selectedTicket.status,
    }); //prepopulate the form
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

  const handleFormSubmit = async () => {
    try {
      setLoading(true);
      if (dialogMode === "add") {
        const response = await api.post("/tickets/createTicket", formData);
        notify(response.data.message, "success");
        console.log("Ticket created:", response.data);
        //setTickets([...tickets, response.data.ticket]);
        await fetchTickets(); // Refresh the list after adding a new ticket
      } else if (dialogMode === "edit" && selectedTicket) {
        const response = await api.put(
          `/tickets/updateTicket/${selectedTicket.id}`,
          formData,
        );
        notify(response.data.message, "success");
        console.log("Ticket updated:", response.data);
        await fetchTickets(); // Refresh the list after updating a ticket
      }
      handleCloseFormDialog();
    } catch (err: any) {
      // setError(err?.response?.data?.message || "Failed to create customer");
      notify(
        err?.response?.data?.message || "Failed to create ticket",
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
    filteredRows,
    priorityOptions,
    customerOptions,
    selectedCustomer,
  };
};
