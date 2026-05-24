package com.autorabbit.repository;

import com.autorabbit.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmail(String email);

    Optional<Student> findByEnrollmentNumber(String enrollmentNumber);

    List<Student> findByDepartment(String department);

    List<Student> findBySemester(String semester);

    List<Student> findByStatus(Student.StudentStatus status);

    List<Student> findByDepartmentAndSemester(String department, String semester);

    @Query("SELECT s FROM Student s WHERE LOWER(s.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(s.lastName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Student> searchByName(String name);

    @Query("SELECT COUNT(s) FROM Student s WHERE s.department = :department")
    Long countByDepartment(String department);

    boolean existsByEmail(String email);

    boolean existsByEnrollmentNumber(String enrollmentNumber);
}
