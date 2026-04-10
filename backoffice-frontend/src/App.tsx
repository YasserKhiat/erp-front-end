import { Navigate, Route, Routes } from 'react-router-dom'
import { BackOfficeLayout } from './app/layouts/BackOfficeLayout'
import { ProtectedRoute } from './app/routes/ProtectedRoute'
import { DashboardPage } from './modules/dashboard/DashboardPage'
import { InventoryPage } from './modules/inventory/InventoryPage'
import { LoginPage } from './modules/auth/LoginPage'
import { OrdersPage } from './modules/orders/OrdersPage'
import { ReservationsPage } from './modules/reservations/ReservationsPage'
import { TablesPage } from './modules/tables/TablesPage'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<BackOfficeLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/tables" element={<TablesPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
