package com.autorabbit.service;

import com.autorabbit.model.Course;
import com.autorabbit.model.Faculty;
import com.autorabbit.model.Attendance;
import com.autorabbit.repository.CourseRepository;
import com.autorabbit.repository.FacultyRepository;
import com.autorabbit.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private FacultyRepository facultyRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(Long id) {
        return courseRepository.findById(id);
    }

    public Course createCourse(Course course) {
        if (courseRepository.existsByCourseCode(course.getCourseCode())) {
            throw new RuntimeException("Course code already exists: " + course.getCourseCode());
        }
        return courseRepository.save(course);
    }

    public Course updateCourse(Long id, Course updatedCourse) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));

        existing.setCourseName(updatedCourse.getCourseName());
        existing.setDescription(updatedCourse.getDescription());
        existing.setDepartment(updatedCourse.getDepartment());
        existing.setCredits(updatedCourse.getCredits());
        existing.setSemester(updatedCourse.getSemester());
        existing.setMaxStudents(updatedCourse.getMaxStudents());
        existing.setStatus(updatedCourse.getStatus());
        return courseRepository.save(existing);
    }

    public Course assignFaculty(Long courseId, Long facultyId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + courseId));
        Faculty faculty = facultyRepository.findById(facultyId)
                .orElseThrow(() -> new RuntimeException("Faculty not found with id: " + facultyId));
        course.setFaculty(faculty);
        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));

        // Delete all attendance records associated with this course first
        List<Attendance> attendances = attendanceRepository.findByCourseId(id);
        attendanceRepository.deleteAll(attendances);

        courseRepository.delete(course);
    }

    public List<Course> getCoursesByDepartment(String department) {
        return courseRepository.findByDepartment(department);
    }

    public List<Course> getCoursesBySemester(String semester) {
        return courseRepository.findBySemester(semester);
    }

    public List<Course> searchCourses(String name) {
        return courseRepository.searchByCourseName(name);
    }

    public long getTotalCourses() {
        return courseRepository.count();
    }
}
