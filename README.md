# 🎓 Campus Management System

> **Built for AutoRabbit | Hyderabad**
> A full-featured REST API backend for managing college campus operations.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **Java 17+** | Core language |
| **Spring Boot 3.2** | Web framework |
| **Spring Data JPA** | Database ORM |
| **H2 Database** | In-memory database |
| **Maven** | Build tool |
| **REST API** | JSON-based communication |

---

## 📦 Project Structure

```
campus-management/
├── src/main/java/com/autorabbit/
│   ├── CampusManagementApplication.java   # Main entry point
│   ├── model/
│   │   ├── Student.java                   # Student entity
│   │   ├── Faculty.java                   # Faculty entity
│   │   ├── Course.java                    # Course entity
│   │   └── Attendance.java                # Attendance entity
│   ├── repository/
│   │   ├── StudentRepository.java
│   │   ├── FacultyRepository.java
│   │   ├── CourseRepository.java
│   │   └── AttendanceRepository.java
│   ├── service/
│   │   ├── StudentService.java
│   │   ├── FacultyService.java
│   │   ├── CourseService.java
│   │   └── AttendanceService.java
│   ├── controller/
│   │   ├── StudentController.java
│   │   ├── FacultyController.java
│   │   ├── CourseController.java
│   │   ├── AttendanceController.java
│   │   └── DashboardController.java
│   ├── dto/
│   │   └── ApiResponse.java               # Generic response wrapper
│   └── config/
│       └── DataLoader.java                # Sample data seeder
└── src/main/resources/
    └── application.properties
```

---

## ▶️ How to Run

```bash
# Clone / navigate to project
cd campus-management

# Build the project
mvn clean package -DskipTests

# Run the server
mvn spring-boot:run
```

Server starts at: **http://localhost:8080**
H2 Console at: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:campusdb`
- Username: `admin` | Password: `admin123`

---

## 📡 API Endpoints

### 🎓 Students  `/api/students`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| GET | `/api/students/enrollment/{no}` | Get by enrollment number |
| GET | `/api/students/department/{dept}` | Filter by department |
| GET | `/api/students/semester/{sem}` | Filter by semester |
| GET | `/api/students/search?name=Ashish` | Search by name |
| GET | `/api/students/count` | Total student count |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

### 👨‍🏫 Faculty  `/api/faculty`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/faculty` | Get all faculty |
| GET | `/api/faculty/{id}` | Get faculty by ID |
| GET | `/api/faculty/department/{dept}` | Filter by department |
| GET | `/api/faculty/search?name=Rajesh` | Search by name |
| POST | `/api/faculty` | Create new faculty |
| PUT | `/api/faculty/{id}` | Update faculty |
| DELETE | `/api/faculty/{id}` | Delete faculty |

### 📚 Courses  `/api/courses`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/{id}` | Get course by ID |
| GET | `/api/courses/department/{dept}` | Filter by department |
| GET | `/api/courses/semester/{sem}` | Filter by semester |
| GET | `/api/courses/search?name=Data` | Search by name |
| PUT | `/api/courses/{cid}/assign-faculty/{fid}` | Assign faculty to course |
| POST | `/api/courses` | Create new course |
| PUT | `/api/courses/{id}` | Update course |
| DELETE | `/api/courses/{id}` | Delete course |

### 📋 Attendance  `/api/attendance`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/attendance/mark` | Mark attendance |
| GET | `/api/attendance/student/{id}` | Get by student |
| GET | `/api/attendance/course/{id}` | Get by course |
| GET | `/api/attendance/date/{date}` | Get by date |
| GET | `/api/attendance/stats?studentId=1&courseId=1` | Attendance % stats |
| PUT | `/api/attendance/{id}` | Update record |
| DELETE | `/api/attendance/{id}` | Delete record |

### 📊 Dashboard  `/api/dashboard`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Summary statistics |

---

## 📝 Sample API Requests

### Create a Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Ravi",
    "lastName": "Kumar",
    "email": "ravi.kumar@student.edu",
    "phoneNumber": "9876543299",
    "enrollmentNumber": "2024CS010",
    "department": "Computer Science",
    "semester": "Semester 1",
    "cgpa": 8.0
  }'
```

### Mark Attendance
```bash
curl -X POST "http://localhost:8080/api/attendance/mark?studentId=1&courseId=1&date=2026-05-24&status=PRESENT"
```

### Get Attendance Stats
```bash
curl "http://localhost:8080/api/attendance/stats?studentId=1&courseId=1"
```

---

## 🌟 Key Features

- ✅ **Full CRUD** for Students, Faculty, and Courses
- ✅ **Attendance Tracking** with percentage calculation
- ✅ **Automatic shortage detection** (< 75% = SHORTAGE)
- ✅ **Search & Filter** by name, department, semester
- ✅ **Role-based Data** — Faculty assigned to Courses
- ✅ **Validation** — email, required fields, duplicate checks
- ✅ **Generic API Response** with success/error wrapping
- ✅ **Sample data** auto-loaded on startup
- ✅ **H2 Console** for live database inspection

---

## 👨‍💻 Author

**Ashish** | Campus Management System
Built as a Java project submission for **AutoRabbit, Hyderabad**
