import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    localStorage.setItem('userRole', selectedRole);
    if (selectedRole === 'HR') {
      navigate('/hr/dashboard');
    } else {
      navigate('/candidate/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">📋</div>
          <h1>Candidate Search</h1>
          <p>HR Recruitment System</p>
        </div>

        <div className="role-selection">
          <h2>Select Your Role</h2>
          <p className="subtitle">Choose how you want to continue</p>

          <div className="role-options">
            <button 
              className="role-btn hr-btn"
              onClick={() => handleRoleSelect('HR')}
            >
              <span className="role-icon">👔</span>
              <span className="role-text">
                <strong>HR Manager</strong>
                <small>Post jobs, manage candidates</small>
              </span>
            </button>

            <button 
              className="role-btn candidate-btn"
              onClick={() => handleRoleSelect('CANDIDATE')}
            >
              <span className="role-icon">👤</span>
              <span className="role-text">
                <strong>Candidate</strong>
                <small>Browse jobs, apply online</small>
              </span>
            </button>
          </div>
        </div>

        <div className="login-footer">
          <p>System v2.0 • Role-based Access</p>
        </div>
      </div>
    </div>
  );
};

export default Login;