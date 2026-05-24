package com.autorabbit.service;

import com.autorabbit.model.Attendance;
import com.autorabbit.model.Course;
import com.autorabbit.model.Student;
import com.autorabbit.repository.AttendanceRepository;
import com.autorabbit.repository.CourseRepository;
import com.autorabbit.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseRepository courseRepository;

    public Attendance markAttendance(Long studentId, Long courseId,
                                      LocalDate date, Attendance.AttendanceStatus status,
                                      String remarks) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found: " + courseId));

        if (attendanceRepository.existsByStudentIdAndCourseIdAndAttendanceDate(studentId, courseId, date)) {
            throw new RuntimeException("Attendance already marked for this student on " + date);
        }

        Attendance attendance = new Attendance(student, course, date, status);
        attendance.setRemarks(remarks);
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public List<Attendance> getAttendanceByCourse(Long courseId) {
        return attendanceRepository.findByCourseId(courseId);
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    public List<Attendance> getAttendanceByStudentAndCourse(Long studentId, Long courseId) {
        return attendanceRepository.findByStudentIdAndCourseId(studentId, courseId);
    }

    public Map<String, Object> getAttendanceStats(Long studentId, Long courseId) {
        long totalClasses = attendanceRepository.countTotalByStudentAndCourse(studentId, courseId);
        long presentCount = attendanceRepository.countPresentByStudentAndCourse(studentId, courseId);
        double percentage = totalClasses > 0 ? ((double) presentCount / totalClasses) * 100 : 0;

        Map<String, Object> stats = new HashMap<>();
        stats.put("studentId", studentId);
        stats.put("courseId", courseId);
        stats.put("totalClasses", totalClasses);
        stats.put("presentCount", presentCount);
        stats.put("absentCount", totalClasses - presentCount);
        stats.put("attendancePercentage", Math.round(percentage * 100.0) / 100.0);
        stats.put("status", percentage >= 75 ? "ELIGIBLE" : "SHORTAGE");
        return stats;
    }

    public Optional<Attendance> getAttendanceById(Long id) {
        return attendanceRepository.findById(id);
    }

    public Attendance updateAttendance(Long id, Attendance.AttendanceStatus status, String remarks) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance record not found: " + id));
        attendance.setStatus(status);
        attendance.setRemarks(remarks);
        return attendanceRepository.save(attendance);
    }

    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}
