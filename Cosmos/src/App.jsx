import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import RequireAuth from './auth/RequireAuth'
import Login from './pages/Login'
// Work group pages
import Transactions from './pages/Transactions'
import Master from './pages/Master'
import Parameters from './pages/Parameters'
import Approval from './pages/Approval'
import Reporting from './pages/Reporting'
// Configuration group pages
import MyBusiness from './pages/MyBusiness'
import Category from './pages/Category'
import ChargeTemplate from './pages/ChargeTemplate'
import PackingType from './pages/PackingType'
// Settings group pages
import Users from './pages/Users'
import RoleAndRights from './pages/RoleAndRights'
import Forms from './pages/Forms'
import DashboardSettings from './pages/DashboardSettings'
import OtherSettings from './pages/OtherSettings'
// Others group pages
import LatestUpdate from './pages/LatestUpdate'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/transactions" replace />} />
          {/* Work group routes */}
          <Route path="transactions" element={<Transactions />} />
          <Route path="master" element={<Master />} />
          <Route path="parameters" element={<Parameters />} />
          <Route path="approval" element={<Approval />} />
          <Route path="reporting" element={<Reporting />} />
          {/* Configuration group routes */}
          <Route path="my-business" element={<MyBusiness />} />
          <Route path="category" element={<Category />} />
          <Route path="charge-template" element={<ChargeTemplate />} />
          <Route path="packing-type" element={<PackingType />} />
          {/* Settings group routes */}
          <Route path="users" element={<Users />} />
          <Route path="role-and-rights" element={<RoleAndRights />} />
          <Route path="forms" element={<Forms />} />
          <Route path="dashboard-settings" element={<DashboardSettings />} />
          <Route path="other-settings" element={<OtherSettings />} />
          {/* Others group routes */}
          <Route path="latest-update" element={<LatestUpdate />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
