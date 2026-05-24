package com.autorabbit.repository;

import com.autorabbit.model.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FacultyRepository extends JpaRepository<Faculty, Long> {

    Optional<Faculty> findByEmail(String email);

    Optional<Faculty> findByEmployeeId(String employeeId);

    List<Faculty> findByDepartment(String department);

    List<Faculty> findByStatus(Faculty.FacultyStatus status);

    List<Faculty> findByDesignation(String designation);

    @Query("SELECT f FROM Faculty f WHERE LOWER(f.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(f.lastName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Faculty> searchByName(String name);

    boolean existsByEmail(String email);

    boolean existsByEmployeeId(String employeeId);
}
