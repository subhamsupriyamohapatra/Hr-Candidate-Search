import { useState, useEffect } from 'react';
import { getAllRequirements, deleteRequirement, updateRequirement, getMatchedCandidates, downloadResume } from '../services/api';
import './Dashboard.css';

const HRDashboard = () => {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingRequirement, setEditingRequirement] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [candidatesModal, setCandidatesModal] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [candidatesLoading, setCandidatesLoading] = useState(false);
  const [candidatesError, setCandidatesError] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const fetchCandidates = async (requirementId) => {
    try {
      setCandidatesLoading(true);
      setCandidatesError(null);
      const response = await getMatchedCandidates(requirementId);
      setCandidates(response.data);
    } catch (err) {
      console.error('Error fetching candidates:', err);
      setCandidatesError('Failed to load candidates');
    } finally {
      setCandidatesLoading(false);
    }
  };

  const handleViewCandidates = (req) => {
    setCandidatesModal(req);
    fetchCandidates(req.id);
  };

  const handleCandidateClick = (candidate, requirement) => {
    setSelectedCandidate({ candidate, requirement });
  };

  const fetchRequirements = async () => {
    try {
      setLoading(true);
      const response = await getAllRequirements();
      setRequirements(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching requirements:', err);
      setError('Failed to load requirements. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequirements();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteRequirement(id);
      setRequirements(prev => prev.filter(req => req.id !== id));
      setDeleteConfirm(null);
    } catch (err) {
      console.error('Error deleting requirement:', err);
      alert('Failed to delete requirement');
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      const response = await updateRequirement(id, data);
      setRequirements(prev => prev.map(req => req.id === id ? response.data : req));
      setEditingRequirement(null);
    } catch (err) {
      console.error('Error updating requirement:', err);
      alert('Failed to update requirement');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: { bg: '#ecfdf5', text: '#059669', border: '#10b981' },
      PAUSED: { bg: '#fef3c7', text: '#d97706', border: '#f59e0b' },
      CLOSED: { bg: '#fee2e2', text: '#dc2626', border: '#ef4444' },
      DRAFT: { bg: '#f3f4f6', text: '#6b7280', border: '#9ca3af' }
    };
    return colors[status] || colors.DRAFT;
  };

  const getPriorityColor = (priority) => {
    const colors = { LOW: '#6b7280', MEDIUM: '#3b82f6', HIGH: '#f59e0b', CRITICAL: '#ef4444' };
    return colors[priority] || colors.MEDIUM;
  };

  const getPriorityBg = (priority) => {
    const colors = { LOW: '#f3f4f6', MEDIUM: '#eff6ff', HIGH: '#fef3c7', CRITICAL: '#fee2e2' };
    return colors[priority] || colors.MEDIUM;
  };

  const filteredRequirements = requirements.filter(req => {
    const matchesStatus = filterStatus === 'ALL' || req.status === filterStatus;
    const matchesSearch = 
      req.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.location?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    ALL: requirements.length,
    ACTIVE: requirements.filter(r => r.status === 'ACTIVE').length,
    PAUSED: requirements.filter(r => r.status === 'PAUSED').length,
    CLOSED: requirements.filter(r => r.status === 'CLOSED').length,
    DRAFT: requirements.filter(r => r.status === 'DRAFT').length
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
          <p>Loading requirements...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-icon">!</div>
        <p>{error}</p>
        <button onClick={fetchRequirements}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-stats">
          <h2>HR Dashboard</h2>
          <div className="stats-row">
            <div className="stat-item" onClick={() => setFilterStatus('ALL')}>
              <span className="stat-count">{statusCounts.ALL}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item active" onClick={() => setFilterStatus('ACTIVE')}>
              <span className="stat-count">{statusCounts.ACTIVE}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-item paused" onClick={() => setFilterStatus('PAUSED')}>
              <span className="stat-count">{statusCounts.PAUSED}</span>
              <span className="stat-label">Paused</span>
            </div>
            <div className="stat-item closed" onClick={() => setFilterStatus('CLOSED')}>
              <span className="stat-count">{statusCounts.CLOSED}</span>
              <span className="stat-label">Closed</span>
            </div>
          </div>
        </div>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search requirements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {filteredRequirements.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No requirements found</h3>
        </div>
      ) : (
        <div className="requirements-grid">
          {filteredRequirements.map((req, index) => {
            const statusStyle = getStatusColor(req.status);
            const priorityColor = getPriorityColor(req.priority);
            const priorityBg = getPriorityBg(req.priority);

            return (
              <div key={req.id} className="requirement-card" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="card-header">
                  <div className="card-badges">
                    <span className="status-badge" style={{ backgroundColor: statusStyle.bg, color: statusStyle.text, borderColor: statusStyle.border }}>{req.status}</span>
                    <span className="priority-badge" style={{ backgroundColor: priorityBg, color: priorityColor }}>{req.priority}</span>
                  </div>
                  <div className="card-actions">
                    <button className="action-btn view-btn" onClick={() => handleViewCandidates(req)} title="View Candidates">👤</button>
                    <button className="action-btn edit-btn" onClick={() => setEditingRequirement(req)} title="Edit">✎</button>
                    <button className="action-btn delete-btn" onClick={() => setDeleteConfirm(req)} title="Delete">🗑</button>
                  </div>
                </div>

                <div className="card-body">
                  <div className="job-id-badge">#{req.id}</div>
                  <h3 className="job-title">{req.jobTitle}</h3>
                  <div className="job-meta">
                    <div className="meta-item"><span>🏢</span><span>{req.department || 'N/A'}</span></div>
                    <div className="meta-item"><span>📍</span><span>{req.location || 'N/A'}</span></div>
                    <div className="meta-item"><span>💼</span><span>{req.employmentType || 'N/A'}</span></div>
                    <div className="meta-item"><span>💰</span><span>{req.salaryMin && req.salaryMax ? `${req.salaryMin} - ${req.salaryMax}` : req.salaryMin || req.salaryMax || 'Negotiable'}</span></div>
                  </div>

                  {req.skills && (
                    <div className="skills-section">
                      <span className="skills-label">Skills:</span>
                      <div className="skills-tags">
                        {req.skills.split(',').map((skill, i) => (
                          <span key={i} className="skill-tag">{skill.trim()}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="card-footer">
                  <span className="created-date">Created: {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'N/A'}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editingRequirement && (
        <EditModal requirement={editingRequirement} onSave={handleUpdate} onClose={() => setEditingRequirement(null)} />
      )}

      {deleteConfirm && (
        <DeleteConfirmModal requirement={deleteConfirm} onConfirm={handleDelete} onClose={() => setDeleteConfirm(null)} />
      )}

      {candidatesModal && (
        <CandidatesModal 
          requirement={candidatesModal} 
          candidates={candidates} 
          loading={candidatesLoading} 
          error={candidatesError}
          onClose={() => setCandidatesModal(null)}
          onCandidateClick={handleCandidateClick}
        />
      )}

      {selectedCandidate && (
        <AnalyticsModal 
          candidate={selectedCandidate.candidate} 
          requirement={selectedCandidate.requirement}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
};

const EditModal = ({ requirement, onSave, onClose }) => {
  const [formData, setFormData] = useState({ ...requirement });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSave(requirement.id, formData);
    setIsSubmitting(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Requirement</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Job Title *</label>
              <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows="3" />
            </div>
            <div className="form-group"><label>Department</label><select name="department" value={formData.department} onChange={handleChange}><option value="Engineering">Engineering</option><option value="Product">Product</option><option value="Design">Design</option><option value="Marketing">Marketing</option><option value="Sales">Sales</option><option value="Human Resources">Human Resources</option><option value="Finance">Finance</option><option value="Operations">Operations</option></select></div>
            <div className="form-group"><label>Location</label><input type="text" name="location" value={formData.location} onChange={handleChange} /></div>
            <div className="form-group"><label>Experience</label><input type="text" name="experience" value={formData.experience} onChange={handleChange} /></div>
            <div className="form-group"><label>Employment Type</label><select name="employmentType" value={formData.employmentType} onChange={handleChange}><option value="Full-time">Full-time</option><option value="Part-time">Part-time</option><option value="Contract">Contract</option><option value="Internship">Internship</option><option value="Remote">Remote</option></select></div>
            <div className="form-group"><label>Min Salary</label><input type="text" name="salaryMin" value={formData.salaryMin} onChange={handleChange} /></div>
            <div className="form-group"><label>Max Salary</label><input type="text" name="salaryMax" value={formData.salaryMax} onChange={handleChange} /></div>
            <div className="form-group full-width"><label>Skills</label><input type="text" name="skills" value={formData.skills} onChange={handleChange} /></div>
            <div className="form-group"><label>Status</label><select name="status" value={formData.status} onChange={handleChange}><option value="DRAFT">Draft</option><option value="ACTIVE">Active</option><option value="PAUSED">Paused</option><option value="CLOSED">Closed</option></select></div>
            <div className="form-group"><label>Priority</label><select name="priority" value={formData.priority} onChange={handleChange}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="CRITICAL">Critical</option></select></div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DeleteConfirmModal = ({ requirement, onConfirm, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="delete-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="delete-icon">⚠</div>
        <h3>Delete Requirement?</h3>
        <p>Are you sure you want to delete "{requirement.jobTitle}"?</p>
        <p className="warning-text">This action cannot be undone.</p>
        <div className="delete-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-delete" onClick={() => onConfirm(requirement.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
};

const CandidatesModal = ({ requirement, candidates, loading, error, onClose, onCandidateClick }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="candidates-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Candidates for {requirement.jobTitle}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {loading && <div className="loading-message">Loading candidates...</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && candidates.length === 0 && (
            <div className="empty-message">No candidates have applied yet.</div>
          )}
          {!loading && !error && candidates.length > 0 && (
            <div className="candidates-list">
              {candidates.map((candidate, index) => {
                const fullName = candidate.firstName + (candidate.middleName ? ' ' + candidate.middleName : '') + (candidate.lastName ? ' ' + candidate.lastName : '');
                const reqSkills = requirement.skills ? requirement.skills.toLowerCase().split(',').map(s => s.trim()).filter(s => s) : [];
                const candSkills = candidate.skills ? candidate.skills.toLowerCase().split(',').map(s => s.trim()).filter(s => s) : [];
                const matchedSkills = reqSkills.filter(rs => candSkills.some(cs => cs.includes(rs) || rs.includes(cs)));
                const skillsMatch = reqSkills.length > 0 ? Math.round((matchedSkills.length / reqSkills.length) * 100) : 0;
                let expMatch = 0;
                let expRange = { min: 0, max: 0 };
                if (requirement.experience && candidate.experience) {
                  const reqExpStr = requirement.experience.toLowerCase().replace(/\s/g, '');
                  const candExpStr = candidate.experience.toLowerCase().replace(/\D/g, '');
                  
                  if (reqExpStr.includes('-')) {
                    const parts = reqExpStr.split('-').map(p => parseInt(p) || 0);
                    expRange.min = parts[0] || 0;
                    expRange.max = parts[1] || parts[0] || 0;
                  } else {
                    expRange.min = parseInt(reqExpStr) || 0;
                    expRange.max = expRange.min;
                  }
                  
                  const candYears = parseInt(candExpStr) || 0;
                  if (candYears >= expRange.min && candYears <= expRange.max) {
                    expMatch = 100;
                  } else if (candYears > expRange.max) {
                    expMatch = 100;
                  } else if (candYears >= expRange.min - 1) {
                    expMatch = 70;
                  } else if (candYears > 0) {
                    expMatch = Math.max(0, Math.round((candYears / expRange.min) * 100));
                  }
                }
                const overall = Math.round((skillsMatch * 0.7) + (expMatch * 0.3));
                const getBadgeColor = (percent) => {
                  if (percent >= 70) return '#10b981';
                  if (percent >= 40) return '#f59e0b';
                  return '#ef4444';
                };
                return (
<div key={candidate.id || index} className="candidate-item" onClick={() => onCandidateClick && onCandidateClick(candidate, requirement)}>
                  <div className="candidate-avatar">{fullName.trim().charAt(0).toUpperCase()}</div>
                  <div className="candidate-match-badge" style={{ backgroundColor: getBadgeColor(overall) }}>{overall}%</div>
                  <div className="candidate-info">
                    <h4>{fullName.trim()}</h4>
                    <p>{candidate.email || 'No email'}</p>
                    {candidate.appliedAt && (
                      <span className="applied-date">Applied: {new Date(candidate.appliedAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const handleDownloadResume = async (candidateId) => {
  try {
    const response = await downloadResume(candidateId);
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `resume-${candidateId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading resume:', error);
    alert('Failed to download resume');
  }
};

const AnalyticsModal = ({ candidate, requirement, onClose }) => {
  if (!candidate || !requirement) return null;

  const reqSkills = requirement.skills ? requirement.skills.toLowerCase().split(',').map(s => s.trim()).filter(s => s) : [];
  const candSkills = candidate.skills ? candidate.skills.toLowerCase().split(',').map(s => s.trim()).filter(s => s) : [];
  
  const matchedSkills = reqSkills.filter(rs => candSkills.some(cs => cs.includes(rs) || rs.includes(cs)));
  const skillsMatch = reqSkills.length > 0 ? Math.round((matchedSkills.length / reqSkills.length) * 100) : 0;
  
  let experienceMatch = 0;
  let expRange = { min: 0, max: 0 };
  if (requirement.experience && candidate.experience) {
    const reqExpStr = requirement.experience.toLowerCase().replace(/\s/g, '');
    const candExpStr = candidate.experience.toLowerCase().replace(/\D/g, '');
    
    if (reqExpStr.includes('-')) {
      const parts = reqExpStr.split('-').map(p => parseInt(p) || 0);
      expRange.min = parts[0] || 0;
      expRange.max = parts[1] || parts[0] || 0;
    } else {
      expRange.min = parseInt(reqExpStr) || 0;
      expRange.max = expRange.min;
    }
    
    const candYears = parseInt(candExpStr) || 0;
    
    if (candYears >= expRange.min && candYears <= expRange.max) {
      experienceMatch = 100;
    } else if (candYears > expRange.max) {
      experienceMatch = 100;
    } else if (candYears >= expRange.min - 1) {
      experienceMatch = 70;
    } else if (candYears > 0) {
      experienceMatch = Math.max(0, Math.round((candYears / expRange.min) * 100));
    }
  }

  const overall = Math.round((skillsMatch * 0.7) + (experienceMatch * 0.3));

  const getColor = (percent) => {
    if (percent >= 70) return '#10b981';
    if (percent >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const fullName = candidate.firstName + (candidate.middleName ? ' ' + candidate.middleName : '') + (candidate.lastName ? ' ' + candidate.lastName : '');

  const circumference = 2 * Math.PI * 70;
  const skillsOffset = circumference - (skillsMatch / 100) * circumference;
  const experienceOffset = circumference - (experienceMatch / 100) * circumference;
  const overallOffset = circumference - (overall / 100) * circumference;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="analytics-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Candidate Profile Analytics</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="analytics-body">
          <div className="analytics-summary">
            <div className="donut-container">
              <svg className="donut-chart" viewBox="0 0 160 160">
                <circle className="donut-circle-bg" cx="80" cy="80" r="70" />
                <circle 
                  className="donut-circle-fill" 
                  cx="80" 
                  cy="80" 
                  r="70"
                  style={{
                    stroke: getColor(overall),
                    strokeDasharray: circumference,
                    strokeDashoffset: overallOffset
                  }}
                />
              </svg>
              <div className="donut-center">
                <div className="donut-center-value" style={{ color: getColor(overall) }}>{overall}%</div>
                <div className="donut-center-label">Match</div>
              </div>
            </div>
            <div className="candidate-name">{fullName.trim()}</div>
            <div className="candidate-email">{candidate.email}</div>
            <button 
              className="download-resume-btn"
              onClick={() => handleDownloadResume(candidate.id)}
            >
              Download Resume
            </button>
          </div>

          <div className="analytics-section">
            <h3>Skills Match - {skillsMatch}%</h3>
            <div className="mini-donut-container">
              <div className="mini-donut">
                <svg className="mini-donut-chart" viewBox="0 0 70 70">
                  <circle className="mini-donut-circle-bg" cx="35" cy="35" r="28" />
                  <circle 
                    className="mini-donut-circle-fill" 
                    cx="35" 
                    cy="35" 
                    r="28"
                    style={{
                      stroke: getColor(skillsMatch),
                      strokeDasharray: circumference,
                      strokeDashoffset: skillsOffset
                    }}
                  />
                </svg>
                <div className="mini-donut-center" style={{ color: getColor(skillsMatch) }}>{skillsMatch}%</div>
              </div>
              <div className="section-details">
                <div className="progress-info">{matchedSkills.length} of {reqSkills.length} skills matched</div>
                <div className="skills-list">
                  {reqSkills.map(skill => (
                    <span key={skill} className={`skill-tag ${matchedSkills.includes(skill) ? 'matched' : 'not-matched'}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="analytics-section">
            <h3>Experience Match - {experienceMatch}%</h3>
            <div className="mini-donut-container">
              <div className="mini-donut">
                <svg className="mini-donut-chart" viewBox="0 0 70 70">
                  <circle className="mini-donut-circle-bg" cx="35" cy="35" r="28" />
                  <circle 
                    className="mini-donut-circle-fill" 
                    cx="35" 
                    cy="35" 
                    r="28"
                    style={{
                      stroke: getColor(experienceMatch),
                      strokeDasharray: circumference,
                      strokeDashoffset: experienceOffset
                    }}
                  />
                </svg>
                <div className="mini-donut-center" style={{ color: getColor(experienceMatch) }}>{experienceMatch}%</div>
              </div>
              <div className="section-details">
                <div className="experience-details">
                  <div>
                    <span>Required</span>
                    <span>{requirement.experience || 'Not specified'}</span>
                  </div>
                  <div>
                    <span>Candidate</span>
                    <span style={{ color: experienceMatch >= 70 ? '#10b981' : '#ef4444' }}>
                      {candidate.experience || 'Not specified'} 
                      {experienceMatch >= 100 && ' (Perfect fit!)'}
                      {experienceMatch >= 70 && experienceMatch < 100 && ' (Good fit)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;