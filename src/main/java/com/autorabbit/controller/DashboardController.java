package com.autorabbit.controller;

import com.autorabbit.dto.ApiResponse;
import com.autorabbit.service.AttendanceService;
import com.autorabbit.service.CourseService;
import com.autorabbit.service.FacultyService;
import com.autorabbit.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired private StudentService studentService;
    @Autowired private FacultyService facultyService;
    @Autowired private CourseService courseService;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentService.getTotalStudents());
        stats.put("totalFaculty", facultyService.getTotalFaculty());
        stats.put("totalCourses", courseService.getTotalCourses());
        stats.put("departmentWiseStudents", Map.of(
            "Computer Science", studentService.getStudentCountByDepartment("Computer Science"),
            "Electronics", studentService.getStudentCountByDepartment("Electronics"),
            "Mechanical", studentService.getStudentCountByDepartment("Mechanical"),
            "Civil", studentService.getStudentCountByDepartment("Civil")
        ));
        return ResponseEntity.ok(ApiResponse.success("Dashboard statistics", stats));
    }
}
