import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/Register/RegisterPage";
import LoginPage from "./pages/Login/LoginPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import { AppLayout } from "./layout/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import { CustomerListPage } from "./pages/Customers/CustomerListPage";
import { TicketListPage } from "./pages/Tickets/TicketListPage";
import { NotificationProvider } from "./context/NotificationContext";
function App() {
  return (
    <NotificationProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* <Route path="/CustomerList" element={<CustomerListPage />} /> */}
        {/* Protected routes */}
        <Route element={<AppLayout />}>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/CustomerList"
            element={
              <ProtectedRoute>
                <CustomerListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Tickets"
            element={
              <ProtectedRoute>
                <TicketListPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </NotificationProvider>
  );
}

export default App;
