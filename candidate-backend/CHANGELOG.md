# Backend Changelog

All changes, fixes, and new features added to the Candidate Search Backend.

---

## Recent Changes

### 1. CandidateApplication - requirementId Stored as Plain Long (Not Foreign Key)

**Date:** April 17, 2026

**Issue:** When candidates apply for a requirement, the system was storing a foreign key relationship. This caused strict database constraints.

**Fix:** Changed `requirementId` from `@ManyToOne` relationship to a plain `Long` field.

**Files Modified:**
- `model/CandidateApplication.java` - Removed `@ManyToOne` relationship, added `private Long requirementId`
- `repository/CandidateApplicationRepository.java` - Added `findByRequirementId()` method
- `service/impl/CandidateApplicationServiceImpl.java` - Updated to use requirementId directly

---

### 2. Resume Download Endpoint

**Date:** April 17, 2026

**New Feature:** Added ability to download candidate resumes.

**New Endpoint:**
```
GET /api/applications/{id}/resume
```

**Response:** Binary file (PDF/DOC)

**Files Modified:**
- `controller/CandidateApplicationController.java` - Added `downloadResume()` endpoint
- `service/CandidateApplicationService.java` - Added `getApplicationById()` method
- `service/impl/CandidateApplicationServiceImpl.java` - Implemented `getApplicationById()` method
- `dto/CandidateApplicationDTO.java` - Added `resumeBytes`, `resumeFileName`, `resumeContentType` fields

---

## Previous Configuration

### Database

- **Database Name:** hr_requirement
- **Server Port:** 1000
- **Tech Stack:** Spring Boot 4.0.5, Java 17, MySQL

### API Endpoints

**Requirements API:**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/requirements` | Create requirement |
| GET | `/api/requirements/all` | Get all requirements |
| GET | `/api/requirements/{id}` | Get by ID |
| PUT | `/api/requirements/{id}` | Update requirement |
| DELETE | `/api/requirements/{id}` | Delete requirement |
| GET | `/api/requirements/status/{status}` | Filter by status |
| GET | `/api/requirements/department/{department}` | Filter by department |
| GET | `/api/requirements/match/{id}` | Get matched candidates |

**Applications API:**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Submit application |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/{id}` | Get by ID |
| GET | `/api/applications/requirement/{requirementId}` | Get by requirement |
| GET | `/api/applications/{id}/resume` | Download resume |

---

## Running the Application

```bash
cd candidate-backend
./mvnw spring-boot:run
```

Or:
```bash
./mvnw clean install
java -jar target/demo-0.0.1-SNAPSHOT.jar
```