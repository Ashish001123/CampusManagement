package com.autorabbit.service;

import com.autorabbit.model.Faculty;
import com.autorabbit.repository.FacultyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FacultyService {

    @Autowired
    private FacultyRepository facultyRepository;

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
        if (!facultyRepository.existsById(id)) {
            throw new RuntimeException("Faculty not found with id: " + id);
        }
        facultyRepository.deleteById(id);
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
