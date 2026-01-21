import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './pages/SplashScreen';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import SignUpWizard from './pages/SignUpWizard';
import BackofficeLogin from './pages/BackofficeLogin';
import BackofficeLayout from './layouts/BackofficeLayout';
import BackofficeDashboard from './pages/BackofficeDashboard';
import BackofficeGuides from './pages/BackofficeGuides';

function App() {
  return (
    <div className="app">
      <Routes>
        {/* App Routes */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUpWizard />} />
        <Route path="/signup-simple" element={<SignUp />} />
        
        {/* Backoffice Routes */}
        <Route path="/backoffice/login" element={<BackofficeLogin />} />
        <Route path="/backoffice" element={<BackofficeLayout />}>
          <Route index element={<Navigate to="/backoffice/dashboard" replace />} />
          <Route path="dashboard" element={<BackofficeDashboard />} />
          <Route path="guides" element={<BackofficeGuides />} />
          <Route path="bookings" element={<div style={{padding: '20px'}}>Gestione Prenotazioni - Coming Soon</div>} />
          <Route path="services" element={<div style={{padding: '20px'}}>Gestione Servizi - Coming Soon</div>} />
          <Route path="agencies" element={<div style={{padding: '20px'}}>Gestione Agenzie - Coming Soon</div>} />
          <Route path="payments" element={<div style={{padding: '20px'}}>Gestione Compensi - Coming Soon</div>} />
          <Route path="settings" element={<div style={{padding: '20px'}}>Impostazioni - Coming Soon</div>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
