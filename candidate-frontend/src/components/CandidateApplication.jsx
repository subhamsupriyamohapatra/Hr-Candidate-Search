import { useState, useRef } from 'react';
import './CandidateApplication.css';

const POPULAR_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue', 'Node.js', 'Express',
  'Java', 'Python', 'Django', 'Flask', 'Spring Boot', 'C#', 'C++', 'C',
  'PHP', 'Laravel', 'Ruby', 'Ruby on Rails', 'Go', 'Rust', 'Kotlin', 'Swift',
  'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Oracle',
  'HTML', 'CSS', 'SASS', 'LESS', 'Tailwind CSS', 'Bootstrap',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins',
  'Git', 'GitHub', 'GitLab', 'Bitbucket',
  'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum', 'Jira',
  'Linux', 'Windows Server', 'Networking', 'Security',
  'Machine Learning', 'AI', 'Data Science', 'TensorFlow', 'PyTorch',
  'Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'UI/UX Design'
];

const CandidateApplication = ({ requirement, onClose, onSubmit }) => {
  console.log("CandidateApplication render, onSubmit:", onSubmit);
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    skills: [],
    linkedIn: '',
    portfolio: ''
  });

  const [skillInput, setSkillInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [resume, setResume] = useState(null);
  const [resumePreview, setResumePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSkillInputChange = (e) => {
    const value = e.target.value;
    setSkillInput(value);
    if (value.length > 0) {
      const filtered = POPULAR_SKILLS.filter(skill =>
        skill.toLowerCase().includes(value.toLowerCase()) &&
        !formData.skills.some(s => s.toLowerCase() === skill.toLowerCase())
      ).slice(0, 8);
      setFilteredSkills(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const addSkill = (skill) => {
    if (skill && !formData.skills.some(s => s.toLowerCase() === skill.toLowerCase())) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
    }
    setSkillInput('');
    setShowSuggestions(false);
  };

  const removeSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      addSkill(skillInput.trim());
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only PDF and Word documents are allowed');
        return;
      }
      setResume(file);
      setResumePreview({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB'
      });
    }
  };

  const removeResume = () => {
    setResume(null);
    setResumePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience is required';
    if (formData.skills.length === 0) newErrors.skills = 'At least one skill is required';
    if (!resume) newErrors.resume = 'Resume is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("handleSubmit called!");
    if (!validateForm()) return;

    setIsSubmitting(true);
    console.log("FormData about to be created...");
    
    const submitData = new FormData();
    submitData.append('firstName', formData.firstName);
    submitData.append('middleName', formData.middleName);
    submitData.append('lastName', formData.lastName);
    submitData.append('email', formData.email);
    submitData.append('phone', formData.phone);
    submitData.append('experience', formData.experience);
    submitData.append('skills', formData.skills.join(', '));
    submitData.append('linkedIn', formData.linkedIn);
    submitData.append('portfolio', formData.portfolio);
    submitData.append('resume', resume);
    submitData.append('requirementId', requirement.id);

    console.log("About to call onSubmit...");
    try {
      if (onSubmit) {
        console.log("Calling onSubmit with formData...");
        await onSubmit(submitData);
        console.log("onSubmit completed");
      }
      setShowSuccess(true);
      setTimeout(() => {
        if (onClose) onClose();
      }, 2000);
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="success-modal" onClick={(e) => e.stopPropagation()}>
          <div className="success-icon">✓</div>
          <h2>Application Submitted!</h2>
          <p>Your application for {requirement.jobTitle} has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="application-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="header-info">
            <h2>Apply Now</h2>
            <p className="requirement-name">{requirement.jobTitle}</p>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && <span className="error-text">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label>Middle Name</label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  placeholder="Michael"
                />
              </div>

              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && <span className="error-text">{errors.lastName}</span>}
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@email.com"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Professional Details</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Experience *</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 3 years in React, 2 years in Node.js"
                  className={errors.experience ? 'error' : ''}
                />
                {errors.experience && <span className="error-text">{errors.experience}</span>}
              </div>

              <div className="form-group full-width">
                <label>Skills *</label>
                <div className="skills-input-container">
                  <div className="selected-skills">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                        <button type="button" onClick={() => removeSkill(skill)}>×</button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={skillInput}
                    onChange={handleSkillInputChange}
                    onKeyDown={handleSkillKeyDown}
                    onFocus={() => skillInput && setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    placeholder="Type a skill and press Enter..."
                    className={errors.skills ? 'error' : ''}
                  />
                  {showSuggestions && filteredSkills.length > 0 && (
                    <div className="suggestions-dropdown">
                      {filteredSkills.map((skill, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => addSkill(skill)}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {errors.skills && <span className="error-text">{errors.skills}</span>}
              </div>

              <div className="form-group">
                <label>LinkedIn Profile</label>
                <input
                  type="url"
                  name="linkedIn"
                  value={formData.linkedIn}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="form-group">
                <label>Portfolio / Website</label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Resume *</h3>
            <div className="resume-upload">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                hidden
              />
              {!resumePreview ? (
                <div 
                  className={`upload-area ${errors.resume ? 'error' : ''}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="upload-icon">📄</div>
                  <p>Drag & drop or click to upload</p>
                  <span>PDF, DOC, DOCX (Max 10MB)</span>
                </div>
              ) : (
                <div className="resume-preview">
                  <div className="file-info">
                    <span className="file-icon">📎</span>
                    <div className="file-details">
                      <p className="file-name">{resumePreview.name}</p>
                      <p className="file-size">{resumePreview.size}</p>
                    </div>
                  </div>
                  <button type="button" className="remove-file" onClick={removeResume}>×</button>
                </div>
              )}
              {errors.resume && <span className="error-text">{errors.resume}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Submitting...
                </>
              ) : (
                <>
                  <span className="btn-icon">✓</span>
                  Submit Application
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidateApplication;