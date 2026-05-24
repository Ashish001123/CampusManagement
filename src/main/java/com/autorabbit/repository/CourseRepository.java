package com.autorabbit.repository;

import com.autorabbit.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    Optional<Course> findByCourseCode(String courseCode);

    List<Course> findByDepartment(String department);

    List<Course> findBySemester(String semester);

    List<Course> findByStatus(Course.CourseStatus status);

    List<Course> findByFacultyId(Long facultyId);

    @Query("SELECT c FROM Course c WHERE LOWER(c.courseName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Course> searchByCourseName(String name);

    boolean existsByCourseCode(String courseCode);
}
