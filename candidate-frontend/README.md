# Candidate Search Frontend

A modern, professional React frontend for managing job requirements in an HR recruitment system.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8.0.8-646CFF?logo=vite)
![Axios](https://img.shields.io/badge/Axios-1.7.7-5A29E4?logo=axios)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Integration](#api-integration)
- [Components](#components)
- [API Endpoints Reference](#api-endpoints-reference)
- [Data Model](#data-model)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This frontend application provides a user-friendly interface for HR professionals to manage job requirements. It connects to a Spring Boot backend API and offers a complete CRUD (Create, Read, Update, Delete) functionality with a professional dashboard view.

## 🛠 Tech Stack

- **Framework:** React 18.3.1
- **Build Tool:** Vite 8.0.8
- **HTTP Client:** Axios 1.7.7
- **Styling:** Pure CSS with modern design patterns
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
candidate-frontend/
├── src/
│   ├── components/
│   │   ├── RequirementForm.jsx    # Form for creating requirements
│   │   ├── RequirementForm.css    # Form styling
│   │   ├── Dashboard.jsx          # Main dashboard component
│   │   └── Dashboard.css          # Dashboard styling
│   ├── services/
│   │   └── api.js                 # API service layer
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # App-level styling
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── public/
│   └── (static assets)
├── index.html                     # HTML entry point
├── package.json                   # Dependencies & scripts
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## ✨ Features

### Dashboard
- 📊 **Statistics Overview:** Real-time count of requirements by status
- 🔍 **Advanced Search:** Search across job titles, departments, locations, and skills
- 🏷️ **Status Filtering:** Filter by All, Active, Paused, Closed, or Draft
- 📋 **Card Layout:** Beautiful card-based display of all requirements
- 🎨 **Status Badges:** Color-coded status and priority indicators
- 🛠️ **Quick Actions:** Edit and delete buttons on each card
- 📱 **Responsive Design:** Works on all screen sizes

### Create Requirement Form
- ✅ **Form Validation:** Required field validation
- 🎯 **Smart Inputs:** Dropdowns for departments, employment types
- 💰 **Salary Range:** Min/max salary fields
- 🏷️ **Skills Input:** Comma-separated skills tagging
- 📝 **Rich Description:** Multi-line text area
- 🔄 **Auto-Refresh:** Updates dashboard after creation
- ✨ **Success Notifications:** Animated success messages

### Update & Delete
- 📝 **Edit Modal:** Full-featured edit form with all fields
- ⚠️ **Delete Confirmation:** Safety modal before deletion
- 🔄 **Real-time Updates:** Dashboard refreshes automatically

## 📌 Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v16 or higher)
   ```bash
   # Check version
   node --version
   ```

2. **npm** (comes with Node.js) or **yarn**
   ```bash
   # Check version
   npm --version
   ```

3. **Backend Server** (Spring Boot)
   - Must be running on `http://localhost:1000`
   - Database must be configured
   - CORS must allow `http://localhost:5173`

## 🚀 Installation

### Step 1: Clone or Navigate to Project

```bash
cd candidate-frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- react
- react-dom
- axios
- vite (dev dependency)

### Step 3: Verify Installation

```bash
ls node_modules
```

## ⚙️ Configuration

### API Configuration

The API base URL is configured in `src/services/api.js`:

```javascript
const BASE_URL = 'http://localhost:1000/api/requirements';
```

**To change the backend URL**, edit this line in `src/services/api.js`:

```javascript
// For local development
const BASE_URL = 'http://localhost:1000/api/requirements';

// For production
const BASE_URL = 'https://your-api-domain.com/api/requirements';
```

### Environment Variables (Optional)

Create a `.env` file for environment-specific configurations:

```env
VITE_API_BASE_URL=http://localhost:1000
```

Then update `src/services/api.js` to use it:

```javascript
const BASE_URL = import.meta.env.VITE_API_BASE_URL + '/api/requirements';
```

### CORS Configuration

Ensure your backend allows requests from the frontend. In Spring Boot, update `CorsConfig.java`:

```java
registry.addMapping("/api/**")
        .allowedOrigins(
            "http://localhost:5173",  // Vite default
            "http://localhost:3000",
            "http://localhost:5174"   // Alternative Vite port
        )
        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
        .allowedHeaders("*")
        .maxAge(3600);
```

## 🏃 Running the Application

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

### Build for Production

Create an optimized production build:

```bash
npm run build
```

This generates files in the `dist/` folder:
- `index.html`
- `assets/index-*.css`
- `assets/index-*.js`

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

### Other Scripts

```bash
npm run lint    # Run ESLint (if configured)
```

## 🔌 API Integration

All API calls are centralized in `src/services/api.js`:

```javascript
import { getAllRequirements } from '../services/api';

// Usage example
const requirements = await getAllRequirements();
```

### Available API Methods

| Method | Function | Endpoint |
|--------|----------|----------|
| GET | `getAllRequirements()` | `/all` |
| GET | `getRequirementById(id)` | `/{id}` |
| POST | `createRequirement(data)` | `/` |
| PUT | `updateRequirement(id, data)` | `/{id}` |
| DELETE | `deleteRequirement(id)` | `/{id}` |
| GET | `getByStatus(status)` | `/status/{status}` |
| GET | `getByDepartment(dept)` | `/department/{dept}` |

### Example: Create Requirement

```javascript
import { createRequirement } from '../services/api';

const newRequirement = {
  jobTitle: 'Senior Software Engineer',
  department: 'Engineering',
  location: 'New York, NY',
  experience: '5-7 years',
  salaryMin: '$120,000',
  salaryMax: '$180,000',
  skills: 'JavaScript, React, Node.js',
  status: 'ACTIVE',
  priority: 'HIGH',
  employmentType: 'Full-time',
  description: 'We are looking for...'
};

const result = await createRequirement(newRequirement);
console.log(result.data);
```

## 🧩 Components

### 1. App (`App.jsx`)

Main application shell with navigation.

**Features:**
- Header with logo and navigation tabs
- Tab switching between Dashboard and Create views
- Automatic refresh trigger on data changes

**Usage:**
```jsx
<App />
```

### 2. Dashboard (`Dashboard.jsx`)

Main dashboard displaying all requirements.

**Props:**
```javascript
refreshTrigger  // number - Force refresh when changed
onDataChange    // function - Callback when data is modified
```

**Usage:**
```jsx
<Dashboard 
  refreshTrigger={refreshCount}
  onDataChange={handleDataChange}
/>
```

### 3. RequirementForm (`RequirementForm.jsx`)

Form for creating new requirements.

**Props:**
```javascript
onRequirementCreated  // function - Callback after successful creation
```

**Usage:**
```jsx
<RequirementForm onRequirementCreated={handleCreated} />
```

### 4. API Service (`services/api.js`)

Centralized API layer using Axios.

**Exports:**
```javascript
getAllRequirements()
getRequirementById(id)
createRequirement(data)
updateRequirement(id, data)
deleteRequirement(id)
getByStatus(status)
getByDepartment(department)
```

## 📡 API Endpoints Reference

Your backend should expose these endpoints:

### Base URL
```
http://localhost:1000/api/requirements
```

### Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/requirements` | Create new requirement | Requirement object |
| GET | `/api/requirements/all` | Get all requirements | - |
| GET | `/api/requirements/{id}` | Get by ID | - |
| PUT | `/api/requirements/{id}` | Update by ID | Requirement object |
| DELETE | `/api/requirements/{id}` | Delete by ID | - |
| GET | `/api/requirements/status/{status}` | Filter by status | - |
| GET | `/api/requirements/department/{dept}` | Filter by department | - |

### Success Response (Create/Update)

```json
{
  "id": 1,
  "jobTitle": "Senior Software Engineer",
  "description": "Full job description...",
  "department": "Engineering",
  "location": "New York, NY",
  "experience": "5-7 years",
  "salaryMin": "$120,000",
  "salaryMax": "$180,000",
  "skills": "JavaScript, React, Node.js",
  "status": "ACTIVE",
  "priority": "HIGH",
  "employmentType": "Full-time",
  "createdAt": "2026-04-15T10:30:00",
  "updatedAt": "2026-04-15T10:30:00"
}
```

## 📊 Data Model

### Requirement Entity

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | Long | Auto | Primary key |
| `jobTitle` | String | ✅ | Job title |
| `description` | String | - | Job description |
| `department` | String | ✅ | Department name |
| `location` | String | ✅ | Job location |
| `experience` | String | - | Required experience |
| `salaryMin` | String | - | Minimum salary |
| `salaryMax` | String | - | Maximum salary |
| `skills` | String | - | Required skills (comma-separated) |
| `status` | Enum | ✅ | ACTIVE, PAUSED, CLOSED, DRAFT |
| `priority` | Enum | ✅ | LOW, MEDIUM, HIGH, CRITICAL |
| `employmentType` | String | - | Employment type |
| `createdAt` | DateTime | Auto | Creation timestamp |
| `updatedAt` | DateTime | Auto | Last update timestamp |

### Enums

**Status:**
- `DRAFT` - Not yet published
- `ACTIVE` - Requirement is open
- `PAUSED` - Temporarily paused
- `CLOSED` - Filled or closed

**Priority:**
- `LOW` - Low priority
- `MEDIUM` - Medium priority (default)
- `HIGH` - High priority
- `CRITICAL` - Critical/urgent

## 🔧 Troubleshooting

### Common Issues

#### 1. CORS Error
```
Access to XMLHttpRequest at 'http://localhost:1000' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

**Solution:** Update backend `CorsConfig.java` to allow the frontend origin.

#### 2. API Connection Refused
```
ECONNREFUSED 127.0.0.1:1000
```

**Solution:** 
- Ensure backend is running
- Check if port 1000 is correct
- Verify backend URL in `src/services/api.js`

#### 3. Empty Dashboard
- Verify database has data
- Check browser console for errors
- Ensure API returns data correctly

#### 4. Form Submission Fails
- Check all required fields are filled
- Verify network tab for error details
- Ensure backend validation passes

### Debug Mode

To enable debug logging, add to your components:

```javascript
axios.interceptors.request.use(request => {
  console.log('Starting Request:', request);
  return request;
});

axios.interceptors.response.use(response => {
  console.log('Response:', response);
  return response;
});
```

## 📝 Development Notes

### Adding New Fields

1. Update backend entity
2. Update database migration
3. Update `RequirementForm.jsx` - add form field
4. Update `Dashboard.jsx` - add to card display
5. Update `EditModal` in Dashboard.jsx - add edit field
6. Update API service if needed

### Styling Guidelines

- Uses CSS variables for theming
- Follows BEM-like naming convention
- Mobile-first responsive design
- Smooth transitions and animations

### Performance Tips

- Use `refreshTrigger` prop to control re-fetching
- Implement pagination for large datasets
- Consider caching with React Query or SWR

## 🎨 Customization

### Change Theme Colors

Edit `src/App.css` or `src/index.css`:

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Add New Navigation Tab

1. Add button in `App.jsx`:
```jsx
<button onClick={() => setCurrentView('newView')}>
  New View
</button>
```

2. Add conditional rendering:
```jsx
{currentView === 'newView' && <NewComponent />}
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues or questions, please check:
- Backend repository: `candidate-backend`
- API documentation: Backend README

---

**Built with ❤️ using React & Vite**

**Version:** 1.0.0  
**Last Updated:** April 2026
