# Candidate Search Backend

A Spring Boot REST API for managing job requirements/candidates in an HR recruitment system.

## Tech Stack

- **Framework:** Spring Boot 4.0.5
- **Language:** Java 17
- **Database:** MySQL
- **Build Tool:** Maven
- **Key Libraries:**
  - Spring Data JPA (database access)
  - Spring Validation (input validation)
  - Lombok (code generation)
  - MySQL Connector

## Project Structure

```
candidate-backend/
├── src/main/java/candidate_search_backend/demo/
│   ├── DemoApplication.java          # Main Spring Boot application
│   ├── config/
│   │   └── CorsConfig.java           # CORS configuration
│   ├── controller/
│   │   ├── RequirementController.java       # Requirement REST API
│   │   └── CandidateApplicationController.java # Application REST API
│   ├── dto/
│   │   ├── RequirementDTO.java       # Requirement Data Transfer Object
│   │   └── CandidateApplicationDTO.java # Application Data Transfer Object
│   ├── exception/
│   │   └── GlobalExceptionHandler.java # Exception handling
│   ├── model/
│   │   ├── Requirement.java           # JPA Entity (Job Requirement)
│   │   └── CandidateApplication.java # JPA Entity (Candidate Application)
│   ├── repository/
│   │   ├── RequirementRepository.java       # Data access for Requirements
│   │   └── CandidateApplicationRepository.java # Data access for Applications
│   └── service/
│       ├── RequirementService.java       # Requirement Service interface
│       ├── RequirementServiceImpl.java # Requirement Service implementation
│       ├── CandidateApplicationService.java    # Application Service interface
│       └── CandidateApplicationServiceImpl.java  # Application Service implementation
├── src/main/resources/
│   └── application.properties         # Application configuration
└── pom.xml                            # Maven dependencies
```

## Configuration

**File:** `src/main/resources/application.properties`

```properties
spring.application.name=demo
server.port=1000
spring.datasource.url=jdbc:mysql://localhost:3306/hr_requirement
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
logging.level.org.springframework.web=INFO
```

**Database:** MySQL database named `hr_requirement`  
**Server Port:** 1000

## API Endpoints

Base URL: `http://localhost:1000/api/requirements`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/requirements` | Create a new requirement |
| GET | `/api/requirements/all` | Get all requirements |
| GET | `/api/requirements/{id}` | Get requirement by ID |
| PUT | `/api/requirements/{id}` | Update requirement |
| DELETE | `/api/requirements/{id}` | Delete requirement |
| GET | `/api/requirements/status/{status}` | Filter by status |
| GET | `/api/requirements/department/{department}` | Filter by department |

## Data Model

### Requirement Entity

| Field | Type | Description |
|-------|------|-------------|
| id | Long | Auto-generated primary key |
| jobTitle | String | Job title (required) |
| description | String | Job description |
| department | String | Department |
| location | String | Job location |
| experience | String | Required experience |
| salaryMin | String | Minimum salary |
| salaryMax | String | Maximum salary |
| skills | String | Required skills |
| status | Enum | ACTIVE, PAUSED, CLOSED, DRAFT |
| priority | Enum | LOW, MEDIUM, HIGH, CRITICAL |
| employmentType | String | Employment type |
| createdAt | LocalDateTime | Creation timestamp |
| updatedAt | LocalDateTime | Last update timestamp |

### Enums

**Status:**
- `ACTIVE` - Requirement is open
- `PAUSED` - Requirement is temporarily paused
- `CLOSED` - Requirement is filled/closed
- `DRAFT` - Not yet published

**Priority:**
- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

## CORS Configuration

The API allows cross-origin requests from:
- `http://localhost:3000`
- `http://localhost:5173`

Allowed methods: GET, POST, PUT, DELETE, OPTIONS

## Exception Handling

- **RuntimeException:** Returns 404 Not Found
- **MethodArgumentNotValidException:** Returns 400 Bad Request with validation errors

## Running the Application

```bash
# Navigate to backend directory
cd candidate-backend

# Run using Maven
./mvnw spring-boot:run

# Or build and run
./mvnw clean install
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

## Sample API Request

**Create Requirement:**
```json
POST /api/requirements
{
  "jobTitle": "Senior Java Developer",
  "description": "Experienced Java developer needed",
  "department": "Engineering",
  "location": "Remote",
  "experience": "5+ years",
  "salaryMin": "80000",
  "salaryMax": "120000",
  "skills": "Java, Spring Boot, MySQL",
  "status": "ACTIVE",
  "priority": "HIGH",
  "employmentType": "Full-time"
}
```

---

## CandidateApplication API

Manages candidate applications for job requirements.

### API Endpoints

Base URL: `http://localhost:1000/api/applications`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Submit a new application (multipart/form-data) |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/{id}` | Get application by ID |
| GET | `/api/applications/requirement/{requirementId}` | Get applications by requirement |

### CandidateApplication Entity

| Field | Type | Description |
|-------|------|-------------|
| id | Long | Auto-generated primary key |
| firstName | String | First name (required) |
| middleName | String | Middle name |
| lastName | String | Last name (required) |
| email | String | Email (required) |
| phone | String | Phone (required) |
| experience | String | Experience details (required) |
| skills | String | Skills (required) |
| linkedIn | String | LinkedIn profile URL |
| portfolio | String | Portfolio website URL |
| resume | byte[] | Resume file (PDF/DOC) |
| resumeFileName | String | Original resume filename |
| resumeContentType | String | Resume content type |
| requirementId | Long | Related requirement ID |
| appliedAt | LocalDateTime | Application timestamp |

### Sample API Request

**Submit Application (multipart/form-data):**
```
POST /api/applications
Content-Type: multipart/form-data

firstName=John
lastName=Doe
email=john.doe@example.com
phone=+1234567890
experience=5+ years in React development
skills=React, Node.js, JavaScript
linkedIn=https://linkedin.com/in/johndoe
portfolio=https://johndoe.dev
resume=[file]
requirementId=1
```

---

## Project Folders Explained

| Folder | Purpose |
|--------|---------|
| `config/` | Configuration classes (CORS, etc.) |
| `controller/` | REST API endpoints |
| `dto/` | Data Transfer Objects for API requests/responses |
| `exception/` | Global exception handling |
| `model/` | JPA entities (database tables) |
| `repository/` | Data access layer (DAO) |
| `service/` | Business logic layer |
