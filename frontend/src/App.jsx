import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import PlaceholderPage from './pages/PlaceholderPage';
import LandingPage from './pages/LandingPage';

// Icons for placeholder pages
import { FaBrain, FaChartPie, FaBox, FaClipboardList, FaFileAlt, FaStore, FaLeaf, FaUser, FaKey } from 'react-icons/fa';

// Global Layout wrapper that renders Navbar conditionally
function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes inside MainLayout */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Dashboard />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/predictions" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="AI Demand Predictions" 
                    description="Our deep neural networks analyze historical consumption patterns to predict next-week demand and reduce surplus food waste."
                    icon={FaBrain}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/analytics" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Waste Analytics" 
                    description="Real-time visual metrics, graphs, and carbon footprint tracker analyzing cost savings and ecological metrics."
                    icon={FaChartPie}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/inventory" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Inventory Management" 
                    description="Monitor active ingredients, shelf life tracker, expiration alarms, and batch replenishment scheduling."
                    icon={FaBox}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/food-prep" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Food Preparation Sheet" 
                    description="Daily automated food preparation lists scaled to match AI demand predictions to prevent overproduction."
                    icon={FaClipboardList}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/reports" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Waste & Sustainability Reports" 
                    description="Generate formatted PDF, Excel, and CSV compliance audit sheets ready for stakeholders and local regulators."
                    icon={FaFileAlt}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/branches" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Multi-Branch Administration" 
                    description="Consolidated administration for multiple outlets, allowing transfer of near-expiry stocks between kitchens."
                    icon={FaStore}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/sustainability" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Ecological Impact Dashboard" 
                    description="Track CO2 equivalent reduction, water footprint saved, and community surplus food donation logs."
                    icon={FaLeaf}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="User Profile Settings" 
                    description="Manage your account information, profile avatar, credentials, and notification settings."
                    icon={FaUser}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/change-password" 
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlaceholderPage 
                    title="Change Account Password" 
                    description="Update your secret credentials. Choose a secure, strong combination to protect your administration logs."
                    icon={FaKey}
                  />
                </MainLayout>
              </ProtectedRoute>
            } 
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
