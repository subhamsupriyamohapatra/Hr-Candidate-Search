import { useState, useEffect } from 'react';
import { getAllRequirements } from '../services/api';
import './CandidateDashboard.css';

const CandidateDashboard = ({ onApply }) => {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchRequirements = async () => {
    try {
      setLoading(true);
      const response = await getAllRequirements();
      setRequirements(response.data.filter(r => r.status === 'ACTIVE'));
    } catch (err) {
      console.error('Error fetching requirements:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequirements();
  }, []);

  const filteredRequirements = requirements.filter(req =>
    req.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.skills?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="candidate-loading">
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
          <p>Loading job openings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="candidate-dashboard">
      <div className="candidate-header">
        <div className="header-content">
          <h2>Available Job Openings</h2>
          <p>{requirements.length} positions available</p>
        </div>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title, department, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span>🔍</span>
        </div>
      </div>

      {filteredRequirements.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💼</div>
          <h3>No jobs found</h3>
          <p>Check back later for new opportunities</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {filteredRequirements.map((req, index) => (
            <div key={req.id} className="job-card" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="job-card-header">
                <span className="job-id">#{req.id}</span>
                <span className="job-type">{req.employmentType || 'Full-time'}</span>
              </div>

              <div className="job-card-body">
                <h3>{req.jobTitle}</h3>
                
                <div className="job-info">
                  <div className="info-item"><span>🏢</span><span>{req.department}</span></div>
                  <div className="info-item"><span>📍</span><span>{req.location}</span></div>
                  {req.experience && <div className="info-item"><span>⏱</span><span>{req.experience}</span></div>}
                </div>

                {req.description && (
                  <p className="job-description">{req.description}</p>
                )}

                {req.skills && (
                  <div className="skills-required">
                    <span>Skills:</span>
                    <div className="skills-list">
                      {req.skills.split(',').map((skill, i) => (
                        <span key={i} className="skill-badge">{skill.trim()}</span>
                      ))}
                    </div>
                  </div>
                )}

                {req.salaryMin && req.salaryMax && (
                  <div className="salary-range">
                    <span>💰</span> {req.salaryMin} - {req.salaryMax}
                  </div>
                )}
              </div>

              <div className="job-card-footer">
                <button className="apply-button" onClick={() => onApply(req)}>
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateDashboard;