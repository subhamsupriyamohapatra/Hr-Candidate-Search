import { useState, useEffect } from 'react';
import { getAllRequirements, deleteRequirement, updateRequirement, getMatchedCandidates, applyToRequirement } from '../services/api';
import CandidateApplication from './CandidateApplication.jsx';
import './Dashboard.css';

const Dashboard = ({ refreshTrigger, onDataChange }) => {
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
  const [applicationModal, setApplicationModal] = useState(null);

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
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    try {
      await deleteRequirement(id);
      setRequirements(prev => prev.filter(req => req.id !== id));
      setDeleteConfirm(null);
      if (onDataChange) onDataChange();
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
      if (onDataChange) onDataChange();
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
    const colors = {
      LOW: '#6b7280',
      MEDIUM: '#3b82f6',
      HIGH: '#f59e0b',
      CRITICAL: '#ef4444'
    };
    return colors[priority] || colors.MEDIUM;
  };

  const getPriorityBg = (priority) => {
    const colors = {
      LOW: '#f3f4f6',
      MEDIUM: '#eff6ff',
      HIGH: '#fef3c7',
      CRITICAL: '#fee2e2'
    };
    return colors[priority] || colors.MEDIUM;
  };

  const filteredRequirements = requirements.filter(req => {
    const matchesStatus = filterStatus === 'ALL' || req.status === filterStatus;
    const matchesSearch = 
      req.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.skills?.toLowerCase().includes(searchTerm.toLowerCase());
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
          <h2>Requirements Dashboard</h2>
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
            <div className="stat-item draft" onClick={() => setFilterStatus('DRAFT')}>
              <span className="stat-count">{statusCounts.DRAFT}</span>
              <span className="stat-label">Draft</span>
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
          <p>
            {filterStatus !== 'ALL' || searchTerm
              ? 'Try adjusting your filters or search term'
              : 'Create your first requirement to get started'}
          </p>
        </div>
      ) : (
        <div className="requirements-grid">
          {filteredRequirements.map((req, index) => {
            const statusStyle = getStatusColor(req.status);
            const priorityColor = getPriorityColor(req.priority);
            const priorityBg = getPriorityBg(req.priority);

            return (
              <div
                key={req.id}
                className="requirement-card"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="card-header">
                  <div className="card-badges">
                    <span
                      className="status-badge"
                      style={{
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.text,
                        borderColor: statusStyle.border
                      }}
                    >
                      {req.status}
                    </span>
                    <span
                      className="priority-badge"
                      style={{
                        backgroundColor: priorityBg,
                        color: priorityColor
                      }}
                    >
                      {req.priority}
                    </span>
                  </div>
                  <div className="card-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => setEditingRequirement(req)}
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => setDeleteConfirm(req)}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </div>
                </div>

                <div className="card-body">
                  <h3 className="job-title">{req.jobTitle}</h3>
                  <div className="job-meta">
                    <div className="meta-item">
                      <span className="meta-icon">🏢</span>
                      <span>{req.department || 'N/A'}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📍</span>
                      <span>{req.location || 'N/A'}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">💼</span>
                      <span>{req.employmentType || 'N/A'}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">💰</span>
                      <span>
                        {req.salaryMin && req.salaryMax
                          ? `${req.salaryMin} - ${req.salaryMax}`
                          : req.salaryMin || req.salaryMax || 'Negotiable'}
                      </span>
                    </div>
                    {req.experience && (
                      <div className="meta-item">
                        <span className="meta-icon">⏱</span>
                        <span>{req.experience}</span>
                      </div>
                    )}
                  </div>

                  {req.description && (
                    <p className="job-description">{req.description}</p>
                  )}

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
                  <span className="created-date">
                    Created: {new Date(req.createdAt).toLocaleDateString()}
                  </span>
                  {req.status === 'ACTIVE' && (
                    <button 
                      className="apply-btn"
                      onClick={() => setApplicationModal(req)}
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editingRequirement && (
        <EditModal
          requirement={editingRequirement}
          onSave={handleUpdate}
          onClose={() => setEditingRequirement(null)}
        />
      )}

      {deleteConfirm && (
        <DeleteConfirmModal
          requirement={deleteConfirm}
          onConfirm={handleDelete}
          onClose={() => setDeleteConfirm(null)}
        />
      )}

      {applicationModal && (
        <CandidateApplication
          requirement={applicationModal}
          onClose={() => setApplicationModal(null)}
          onSubmit={async (formData) => {
            try {
              const response = await applyToRequirement(formData);
              console.log("Application submitted successfully:", response);
            } catch (error) {
              console.error("Error submitting application:", error);
              alert("Error: " + (error.response?.data?.message || error.message));
              throw error;
            }
          }}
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
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select name="department" value={formData.department} onChange={handleChange}>
                <option value="Engineering">Engineering</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Experience</label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Employment Type</label>
              <select name="employmentType" value={formData.employmentType} onChange={handleChange}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div className="form-group">
              <label>Min Salary</label>
              <input
                type="text"
                name="salaryMin"
                value={formData.salaryMin}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Max Salary</label>
              <input
                type="text"
                name="salaryMax"
                value={formData.salaryMax}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>Skills</label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="DRAFT">Draft</option>
                <option value="ACTIVE">Active</option>
                <option value="PAUSED">Paused</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority</label>
              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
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
        <div className="delete-icon">⚠️</div>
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

export default Dashboard;
