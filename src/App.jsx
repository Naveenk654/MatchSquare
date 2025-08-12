import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "./components/AuthPage";
import RoleSelection from "./components/RoleSelection";
import PropertyOwnerDashboard from "./components/PropertyOwnerDashboard";
import FranchiseDashboard from "./components/FranchiseDashboard";
import CapitalCenteredEntrepreneurDashboard from "./components/CapitalCenteredEntrepreneurDashboard";
import BusinessCenteredEntrepreneurDashboard from "./components/BusinessCenteredEntrepreneurDashboard";
import PropertyListing from "./components/PropertyListing";
import Header from "./components/Header";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [entrepreneurType, setEntrepreneurType] = useState(null);

  console.log("App component rendering", { isAuthenticated, userRole, entrepreneurType });

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setEntrepreneurType(null);
  };

  const handleLogoClick = () => {
    // If authenticated and has a role, go to dashboard, otherwise stay on current page
    if (isAuthenticated && userRole) {
      // Already on dashboard, no need to navigate
    } else if (isAuthenticated && !userRole) {
      // On role selection, stay there
    } else {
      // On auth page, stay there
    }
  };

  let DashboardComponent;
  if (userRole === "property-owner") DashboardComponent = <PropertyOwnerDashboard />;
  else if (userRole === "franchise") DashboardComponent = <FranchiseDashboard />;
  else if (userRole === "entrepreneur" && entrepreneurType === "capital-centered") DashboardComponent = <CapitalCenteredEntrepreneurDashboard />;
  else if (userRole === "entrepreneur" && entrepreneurType === "business-centered") DashboardComponent = <BusinessCenteredEntrepreneurDashboard />;
  else DashboardComponent = <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header
        onLogout={handleLogout}
        showLogout={isAuthenticated}
        onLogoClick={handleLogoClick}
      />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {!isAuthenticated ? (
          <AuthPage onAuthSuccess={() => setIsAuthenticated(true)} />
        ) : !userRole ? (
          <RoleSelection
            onRoleSelect={(role, type) => {
              console.log("Role selected:", role, type);
              setUserRole(role);
              if (role === 'entrepreneur') setEntrepreneurType(type);
            }}
          />
        ) : (
          <Routes>
            <Route path="/" element={DashboardComponent} />
            <Route path="/properties" element={<PropertyListing />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        )}
      </main>
    </div>
  );
}
