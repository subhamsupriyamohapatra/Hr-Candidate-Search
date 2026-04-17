import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import Login from './components/Login';
import HRDashboard from './components/HRDashboard';
import HRCreateRequirement from './components/HRCreateRequirement';
import CandidateDashboard from './components/CandidateDashboard';
import CandidateApplication from './components/CandidateApplication';
import './App.css';

const ProtectedRoute = ({ children, allowedRole }) => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    if (!userRole || (allowedRole && userRole !== allowedRole)) {
      navigate('/');
    }
  }, [userRole, allowedRole, navigate]);

  if (!userRole || (allowedRole && userRole !== allowedRole)) {
    return null;
  }

  return children;
};

const Header = ({ role, onLogout }) => {
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo" onClick={() => navigate(`/${role.toLowerCase()}/dashboard`)}>
          <div className="logo-icon">📋</div>
          <div className="logo-text">
            <h1>Candidate Search</h1>
            <span>{role === 'HR' ? 'HR Recruitment System' : 'Job Portal'}</span>
          </div>
        </div>
        
        <nav className="nav-tabs">
          {role === 'HR' && (
            <>
              <button onClick={() => navigate('/hr/dashboard')}>📊 Dashboard</button>
              <button onClick={() => navigate('/hr/create')}>➕ Create Job</button>
            </>
          )}
          {role === 'CANDIDATE' && (
            <button onClick={() => navigate('/candidate/dashboard')}>💼 Openings</button>
          )}
        </nav>

        <div className="header-actions">
          <span className="role-badge">{role}</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
};

const AppContent = () => {
  const [applicationModal, setApplicationModal] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    window.location.href = '/';
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/hr/dashboard" element={
          <ProtectedRoute allowedRole="HR">
            <Header role="HR" onLogout={handleLogout} />
            <main className="app-main">
              <HRDashboard />
            </main>
          </ProtectedRoute>
        } />
        
        <Route path="/hr/create" element={
          <ProtectedRoute allowedRole="HR">
            <Header role="HR" onLogout={handleLogout} />
            <main className="app-main">
              <HRCreateRequirement />
            </main>
          </ProtectedRoute>
        } />
        
        <Route path="/candidate/dashboard" element={
          <ProtectedRoute allowedRole="CANDIDATE">
            <Header role="CANDIDATE" onLogout={handleLogout} />
            <main className="app-main">
              <CandidateDashboard onApply={setApplicationModal} />
            </main>
          </ProtectedRoute>
        } />
      </Routes>

      {applicationModal && (
        <CandidateApplication
          requirement={applicationModal}
          onClose={() => setApplicationModal(null)}
          onSubmit={async (formData) => {
            try {
              const { applyToRequirement } = await import('./services/api');
              const response = await applyToRequirement(formData);
              console.log("Application submitted:", response);
            } catch (error) {
              console.error("Error:", error);
              alert("Error: " + (error.response?.data?.message || error.message));
            }
          }}
        />
      )}

      <footer className="app-footer">
        <p>&copy; 2026 Candidate Search. Built with React & Spring Boot.</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;