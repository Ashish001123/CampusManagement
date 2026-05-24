package com.autorabbit.controller;

import com.autorabbit.dto.ApiResponse;
import com.autorabbit.model.Attendance;
import com.autorabbit.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @PostMapping("/mark")
    public ResponseEntity<ApiResponse<Attendance>> markAttendance(
            @RequestParam Long studentId,
            @RequestParam Long courseId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam Attendance.AttendanceStatus status,
            @RequestParam(required = false) String remarks) {
        try {
            Attendance attendance = attendanceService.markAttendance(studentId, courseId, date, status, remarks);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Attendance marked successfully", attendance));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<List<Attendance>>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Attendance fetched",
                attendanceService.getAttendanceByStudent(studentId)));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<ApiResponse<List<Attendance>>> getByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(ApiResponse.success("Attendance fetched",
                attendanceService.getAttendanceByCourse(courseId)));
    }

    @GetMapping("/date/{date}")
    public ResponseEntity<ApiResponse<List<Attendance>>> getByDate(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(ApiResponse.success("Attendance fetched",
                attendanceService.getAttendanceByDate(date)));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStats(
            @RequestParam Long studentId,
            @RequestParam Long courseId) {
        Map<String, Object> stats = attendanceService.getAttendanceStats(studentId, courseId);
        return ResponseEntity.ok(ApiResponse.success("Attendance statistics", stats));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Attendance>> updateAttendance(
            @PathVariable Long id,
            @RequestParam Attendance.AttendanceStatus status,
            @RequestParam(required = false) String remarks) {
        try {
            Attendance updated = attendanceService.updateAttendance(id, status, remarks);
            return ResponseEntity.ok(ApiResponse.success("Attendance updated", updated));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return ResponseEntity.ok(ApiResponse.success("Attendance deleted", null));
    }
}
