package com.autorabbit.service;

import com.autorabbit.model.Faculty;
import com.autorabbit.model.Course;
import com.autorabbit.repository.FacultyRepository;
import com.autorabbit.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FacultyService {

    @Autowired
    private FacultyRepository facultyRepository;

    @Autowired
    private CourseRepository courseRepository;

    public List<Faculty> getAllFaculty() {
        return facultyRepository.findAll();
    }

    public Optional<Faculty> getFacultyById(Long id) {
        return facultyRepository.findById(id);
    }

    public Faculty createFaculty(Faculty faculty) {
        if (facultyRepository.existsByEmail(faculty.getEmail())) {
            throw new RuntimeException("Email already exists: " + faculty.getEmail());
        }
        if (facultyRepository.existsByEmployeeId(faculty.getEmployeeId())) {
            throw new RuntimeException("Employee ID already exists: " + faculty.getEmployeeId());
        }
        return facultyRepository.save(faculty);
    }

    public Faculty updateFaculty(Long id, Faculty updatedFaculty) {
        Faculty existing = facultyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Faculty not found with id: " + id));

        existing.setFirstName(updatedFaculty.getFirstName());
        existing.setLastName(updatedFaculty.getLastName());
        existing.setPhoneNumber(updatedFaculty.getPhoneNumber());
        existing.setDepartment(updatedFaculty.getDepartment());
        existing.setDesignation(updatedFaculty.getDesignation());
        existing.setQualification(updatedFaculty.getQualification());
        existing.setExperienceYears(updatedFaculty.getExperienceYears());
        existing.setSpecialization(updatedFaculty.getSpecialization());
        existing.setStatus(updatedFaculty.getStatus());
        return facultyRepository.save(existing);
    }

    public void deleteFaculty(Long id) {
        Faculty faculty = facultyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Faculty not found with id: " + id));

        // Set faculty reference to null in all courses before deleting the faculty profile
        List<Course> courses = courseRepository.findByFacultyId(id);
        for (Course course : courses) {
            course.setFaculty(null);
            courseRepository.save(course);
        }

        facultyRepository.delete(faculty);
    }

    public List<Faculty> getFacultyByDepartment(String department) {
        return facultyRepository.findByDepartment(department);
    }

    public List<Faculty> searchFaculty(String name) {
        return facultyRepository.searchByName(name);
    }

    public long getTotalFaculty() {
        return facultyRepository.count();
    }
}
