import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoginModal from './components/auth/LoginModal';
import LikBot from './components/common/LikBot';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Packages from './pages/Packages';
import Employees from './pages/Employees';
import About from './pages/About';
import Feedback from './pages/Feedback';
import CustomerSettings from './pages/CustomerSettings';
import CustomerProfile from './pages/CustomerProfile';
import CustomerDocuments from './pages/CustomerDocuments';
import SecureCustomerDetails from './pages/SecureCustomerDetails';
import CommandOfEmp from './pages/CommandOfEmp';

import PlanApplication from './pages/PlanApplication';
import AdminLayout from './components/admin/AdminLayout';


import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminPolicies from './pages/admin/AdminPolicies';
import AdminApplications from './pages/admin/AdminApplications';
import AdminClaims from './pages/admin/AdminClaims';
import AdminPayments from './pages/admin/AdminPayments';
import AdminAgents from './pages/admin/AdminAgents';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';

// Layout Component for public pages
const MainLayout = ({ onOpenLogin }) => {
  return (
    <>
      <Navbar onOpenLogin={onOpenLogin} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <LikBot />
    </>
  );
};

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleOpenLogin = (plan = null) => {
    setSelectedPlan(plan);
    setIsLoginOpen(true);
  };

  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-lik-white font-sans text-lik-green">

            <Routes>
              {/* Public Routes wrapped in MainLayout */}
              <Route element={<MainLayout onOpenLogin={() => handleOpenLogin(null)} />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/packages" element={<Packages onOpenLogin={handleOpenLogin} />} />
                <Route path="/apply-plan" element={<PlanApplication />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/about" element={<About />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/customer-settings" element={<CustomerSettings />} />
                <Route path="/customer-profile" element={<CustomerProfile />} />
                <Route path="/customer-documents" element={<CustomerDocuments />} />
                <Route path="/secure-customer-details" element={<SecureCustomerDetails />} />
              </Route>

              {/* Command of EMP Route (Standalone) */}
              <Route path="/command-of-emp" element={<CommandOfEmp onOpenLogin={() => handleOpenLogin(null)} />} />

              {/* Admin Routes */}
              <Route path="/admin-lik" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="policies" element={<AdminPolicies />} />
                <Route path="applications" element={<AdminApplications />} />
                <Route path="claims" element={<AdminClaims />} />
                <Route path="payments" element={<AdminPayments />} />
                <Route path="agents" element={<AdminAgents />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="*" element={<div className="p-8 text-center text-gray-500">Section Under Construction</div>} />
              </Route>
            </Routes>

            {/* Overlays */}
            {isLoginOpen && (
              <LoginModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                selectedPlan={selectedPlan}
              />
            )}

          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
