import type { GridColDef } from "@mui/x-data-grid";
import DataGrid from "../../components/DataGrid/DataGrid";
import { useTicketList } from "./useTicketList";
import Box from "@mui/material/Box";
import Button from "../../components/Button/Button";
import FormDialog from "../../components/Dialog/FormDialog";
import TextInput from "../../components/TextInput/TextInput";
import Dropdown from "../../components/Dropdown/Dropdown";
import IconButton from "@mui/material/IconButton";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchBar from "../../components/SearchBar/SearchBar";
import type {
  TicketStatus,
  TicketPriority,
  TicketRow,
} from "../../types/tickets.types";

const columns: GridColDef<TicketRow>[] = [
  { field: "title", headerName: "Title", flex: 1.5 },
  { field: "companyName", headerName: "Company", flex: 1 },
  { field: "contactName", headerName: "Contact", flex: 1 },
  { field: "priority", headerName: "Priority", flex: 0.7 },
  { field: "status", headerName: "Status", flex: 0.7 },
  { field: "assignedTo", headerName: "Assigned to", flex: 1 },
];
export function TicketListPage() {
  const {
    fetchTickets,
    //tickets,
    statusOptions,
    priorityOptions,
    customerOptions,
    selectedCustomer,
    loading,
    openFormDialog,
    formData,
    setFormData,
    handleOpenFormDialog,
    handleCloseFormDialog,
    handleFormDialogChange,
    handleFormSubmit,
    selectedTicket,
    setSelectedTicket,
    handleOpenEditDialog,
    dialogMode,
    searchQuery,
    setSearchQuery,
    filteredRows,
  } = useTicketList();

  // const selectLabel = "Status";
  const fields = [
    { id: "title", name: "title", label: "Title" },
    { id: "description", name: "description", label: "Description" },
  ];

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, py: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 1,
          }}
        >
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              size="small"
              onClick={handleOpenFormDialog}
            >
              Add Ticket
            </Button>

            <Button
              variant="outlined"
              size="small"
              disabled={!selectedTicket}
              onClick={handleOpenEditDialog}
            >
              Edit Ticket
            </Button>
            <IconButton aria-label="refresh" onClick={fetchTickets}>
              <RefreshIcon />
            </IconButton>
          </Box>
          <Box sx={{ width: 350 }}>
            <SearchBar
              placeholder="Type Company name or Contact name..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </Box>
        </Box>
        <h1>Tickets</h1>
        <p>Add, Edit, search, and manage your Tickets all in one place.</p>
        <DataGrid
          columns={columns}
          rows={filteredRows}
          loading={loading}
          onRowSelect={setSelectedTicket}
        />
        <FormDialog
          open={openFormDialog}
          onClose={handleCloseFormDialog}
          title={dialogMode === "add" ? "Add Ticket" : "Edit Ticket"}
          onSubmit={handleFormSubmit}
        >
          <Dropdown
            label="Customer"
            options={customerOptions}
            value={formData.customerId ? String(formData.customerId) : ""}
            onChange={(e) =>
              setFormData({ ...formData, customerId: Number(e.target.value) })
            }
          />

          <Box sx={{ m: 1, color: "text.secondary" }}>
            contact: {selectedCustomer?.contactName ?? "No customer selected"}
          </Box>

          {fields.map((field) => (
            <TextInput
              key={field.id}
              name={field.name}
              label={field.label}
              value={formData[field.name as keyof typeof formData] || ""}
              onChange={handleFormDialogChange}
            />
          ))}
          <Dropdown
            label="Priority"
            options={priorityOptions}
            value={formData.priority}
            onChange={(event) =>
              setFormData({
                ...formData,
                priority: event.target.value as TicketPriority,
              })
            }
          />
          {/* status only when editing as new tickets are always open */}
          {dialogMode === "edit" && (
            <Dropdown
              label="Status"
              options={statusOptions}
              value={formData.status}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  status: event.target.value as TicketStatus,
                })
              }
            />
          )}
        </FormDialog>
      </Box>
    </>
  );
}
