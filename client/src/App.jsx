// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { GuestRoomsPage } from './pages/GuestRoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { LoginPage } from './pages/LoginPage';
<<<<<<< HEAD
=======
import { RegisterPage } from './pages/RegisterPage';
import { AccountsPage } from './pages/AccountsPage';
>>>>>>> origin/csdl-Hoang
import { LandlordPage } from './pages/LandlordPage';
import { BillingPage } from './pages/BillingPage';
import { TenantPage } from './pages/TenantPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<GuestRoomsPage />} />
          <Route path="rooms/:id" element={<RoomDetailPage />} />
          <Route path="login" element={<LoginPage />} />
<<<<<<< HEAD
=======
          <Route path="register" element={<RegisterPage />} />
>>>>>>> origin/csdl-Hoang

          <Route element={<ProtectedRoute allowedRoles={['landlord']} />}>
            <Route path="landlord" element={<LandlordPage />} />
            <Route path="landlord/billing" element={<BillingPage />} />
<<<<<<< HEAD
=======
            <Route path="landlord/accounts" element={<AccountsPage />} />
>>>>>>> origin/csdl-Hoang
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['tenant']} />}>
            <Route path="tenant" element={<TenantPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> origin/csdl-Hoang
