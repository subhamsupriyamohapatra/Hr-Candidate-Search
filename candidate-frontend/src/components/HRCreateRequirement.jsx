import { useState } from 'react';
import { createRequirement } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './RequirementForm.css';

const HRCreateRequirement = () => {
  const [formData, setFormData] = useState({
    jobTitle: '',
    description: '',
    department: '',
    location: '',
    experience: '',
    salaryMin: '',
    salaryMax: '',
    skills: '',
    status: 'DRAFT',
    priority: 'MEDIUM',
    employmentType: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job Title is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await createRequirement(formData);
      setShowSuccess(true);
      setFormData({
        jobTitle: '',
        description: '',
        department: '',
        location: '',
        experience: '',
        salaryMin: '',
        salaryMax: '',
        skills: '',
        status: 'DRAFT',
        priority: 'MEDIUM',
        employmentType: ''
      });
      setTimeout(() => navigate('/hr/dashboard'), 2000);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to create requirement. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Create New Requirement</h2>
        <p>Post a new job opening for candidates</p>
      </div>

      {showSuccess && (
        <div className="success-message">
          <div className="success-icon">✓</div>
          <div className="success-text">
            <strong>Success!</strong>
            <span>Requirement created successfully</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="requirement-form">
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Job Title *</label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              className={errors.jobTitle ? 'error' : ''}
              placeholder="e.g. Senior Software Engineer"
            />
            {errors.jobTitle && <span className="error-message">{errors.jobTitle}</span>}
          </div>

          <div className="form-group full-width">
            <label>Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe the role, responsibilities, and requirements..."
            />
          </div>

          <div className="form-group">
            <label>Department *</label>
            <select name="department" value={formData.department} onChange={handleChange} className={errors.department ? 'error' : ''}>
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Product">Product</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
            </select>
            {errors.department && <span className="error-message">{errors.department}</span>}
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} className={errors.location ? 'error' : ''} placeholder="e.g. Bangalore, India" />
            {errors.location && <span className="error-message">{errors.location}</span>}
          </div>

          <div className="form-group">
            <label>Experience Required</label>
            <input type="text" name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. 3-5 years" />
          </div>

          <div className="form-group">
            <label>Employment Type</label>
            <select name="employmentType" value={formData.employmentType} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          <div className="form-group">
            <label>Minimum Salary</label>
            <input type="text" name="salaryMin" value={formData.salaryMin} onChange={handleChange} placeholder="e.g. ₹10,00,000" />
          </div>

          <div className="form-group">
            <label>Maximum Salary</label>
            <input type="text" name="salaryMax" value={formData.salaryMax} onChange={handleChange} placeholder="e.g. ₹20,00,000" />
          </div>

          <div className="form-group full-width">
            <label>Required Skills</label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. Java, React, Node.js, SQL" />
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

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => setFormData({
            jobTitle: '', description: '', department: '', location: '', experience: '',
            salaryMin: '', salaryMax: '', skills: '', status: 'DRAFT', priority: 'MEDIUM', employmentType: ''
          })}>Clear Form</button>
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Requirement'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HRCreateRequirement;