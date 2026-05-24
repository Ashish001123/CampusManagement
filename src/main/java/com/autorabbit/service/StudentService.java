package com.autorabbit.service;

import com.autorabbit.model.Student;
import com.autorabbit.model.Attendance;
import com.autorabbit.repository.StudentRepository;
import com.autorabbit.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Optional<Student> getStudentByEnrollment(String enrollmentNumber) {
        return studentRepository.findByEnrollmentNumber(enrollmentNumber);
    }

    public Student createStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already exists: " + student.getEmail());
        }
        if (studentRepository.existsByEnrollmentNumber(student.getEnrollmentNumber())) {
            throw new RuntimeException("Enrollment number already exists: " + student.getEnrollmentNumber());
        }
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student updatedStudent) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        existing.setFirstName(updatedStudent.getFirstName());
        existing.setLastName(updatedStudent.getLastName());
        existing.setPhoneNumber(updatedStudent.getPhoneNumber());
        existing.setDepartment(updatedStudent.getDepartment());
        existing.setSemester(updatedStudent.getSemester());
        existing.setCgpa(updatedStudent.getCgpa());
        existing.setAddress(updatedStudent.getAddress());
        existing.setDateOfBirth(updatedStudent.getDateOfBirth());
        existing.setStatus(updatedStudent.getStatus());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        // Delete all attendance records associated with this student first
        List<Attendance> attendances = attendanceRepository.findByStudentId(id);
        attendanceRepository.deleteAll(attendances);

        studentRepository.delete(student);
    }

    public List<Student> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartment(department);
    }

    public List<Student> getStudentsBySemester(String semester) {
        return studentRepository.findBySemester(semester);
    }

    public List<Student> searchStudents(String name) {
        return studentRepository.searchByName(name);
    }

    public long getTotalStudents() {
        return studentRepository.count();
    }

    public long getStudentCountByDepartment(String department) {
        return studentRepository.countByDepartment(department);
    }
}
