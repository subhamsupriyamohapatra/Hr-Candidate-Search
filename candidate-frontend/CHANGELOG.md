# Frontend Changelog

All changes, fixes, and new features added to the Candidate Search Frontend.

---

## Recent Changes

### 1. Candidate Application Form - Fixed onSubmit

**Date:** April 17, 2026

**Issue:** When candidates submitted the application form, it showed success but the data was not being sent to the backend.

**Root Cause:** The `onSubmit` prop was not being passed to the `CandidateApplication` component when rendered from `App.jsx`.

**Fix:** Added `onSubmit` prop with `applyToRequirement` function in `App.jsx`.

**Files Modified:**
- `src/App.jsx` - Added onSubmit handler to CandidateApplication component

---

### 2. Candidate Name Display in Candidates List

**Date:** April 17, 2026

**Issue:** When HR clicked on human icon to see candidates, it showed "Unknown" instead of candidate name.

**Fix:** Combined `firstName`, `middleName`, and `lastName` to display full name.

**Files Modified:**
- `src/components/HRDashboard.jsx` - Updated candidate name display logic

---

### 3. Analytics Dashboard with Donut Charts

**Date:** April 17, 2026

**New Feature:** Added a professional analytics dashboard when HR clicks on a candidate profile.

**Features:**
- Large center donut chart showing overall match percentage
- Mini donut charts for Skills Match and Experience Match
- Color-coded: Green (70%+), Yellow (40-70%), Red (below 40%)
- Skills tags showing matched (green) and unmatched (gray with strikethrough)
- Experience comparison showing required vs candidate
- Download Resume button

**Experience Matching Logic:**
- If requirement is "3-5 years" and candidate has 3, 4, or 5 years = 100% (Perfect fit!)
- If requirement is "3-5 years" and candidate has 6+ years = 100% (Perfect fit - above range)
- If requirement is "3-5 years" and candidate has 2 years = 70% (Good fit)
- If requirement is "3-5 years" and candidate has 1 year = Low %

**Files Modified:**
- `src/components/HRDashboard.jsx` - Added AnalyticsModal component
- `src/components/Dashboard.css` - Added analytics styles, donut charts, animations

---

### 4. Download Resume Button

**Date:** April 17, 2026

**New Feature:** Added button to download candidate resume from the analytics dashboard.

**New API Function:**
```javascript
downloadResume(applicationId)
```

**Files Modified:**
- `src/services/api.js` - Added downloadResume export
- `src/components/HRDashboard.jsx` - Added handleDownloadResume function and button

---

## Previous Features

### Dashboard Features
- Statistics overview with counts by status
- Advanced search across job titles, departments, locations, and skills
- Status filtering (All, Active, Paused, Closed, Draft)
- Card layout for requirements
- Status and priority badges with color coding
- Edit and delete quick actions
- Responsive design

### Create Requirement Form
- Form validation
- Smart dropdowns for departments, employment types
- Salary range fields
- Skills input with comma-separated tagging
- Rich description text area
- Auto-refresh after creation

### Candidate Application Form
- Personal information (first, middle, last name)
- Email and phone validation
- Experience and skills input
- LinkedIn and portfolio URLs
- Resume upload (PDF/DOC)
- Success notifications

---

## Running the Application

```bash
cd candidate-frontend
npm install
npm run dev
```

**Frontend runs at:** http://localhost:5173

---

## API Configuration

The frontend connects to:
- Backend URL: http://localhost:1000
- Requirements API: http://localhost:1000/api/requirements
- Applications API: http://localhost:1000/api/applications