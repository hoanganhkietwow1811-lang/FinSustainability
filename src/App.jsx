import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useStore from './store/useStore';
import Layout from './components/Layout';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import Simulation from './pages/Simulation';
import Projects from './pages/Projects';

const ProtectedRoute = ({ children }) => {
  const hasOnboarded = useStore(state => state.hasOnboarded);
  if (!hasOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />

        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/learn" element={
          <ProtectedRoute>
            <Learn />
          </ProtectedRoute>
        } />

        <Route path="/simulate" element={
          <ProtectedRoute>
            <Simulation />
          </ProtectedRoute>
        } />

        <Route path="/projects" element={
          <ProtectedRoute>
            <Projects />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
