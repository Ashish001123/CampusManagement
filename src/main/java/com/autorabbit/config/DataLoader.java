package com.autorabbit.config;

import com.autorabbit.model.Course;
import com.autorabbit.model.Faculty;
import com.autorabbit.model.Student;
import com.autorabbit.repository.CourseRepository;
import com.autorabbit.repository.FacultyRepository;
import com.autorabbit.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired private StudentRepository studentRepository;
    @Autowired private FacultyRepository facultyRepository;
    @Autowired private CourseRepository courseRepository;

    @Override
    public void run(String... args) throws Exception {
        // Load Faculty
        Faculty f1 = new Faculty("Rajesh", "Kumar", "rajesh.kumar@campus.edu",
                "9876543210", "EMP001", "Computer Science", "Professor");
        f1.setQualification("Ph.D in Computer Science");
        f1.setExperienceYears(12);
        f1.setSpecialization("Machine Learning");

        Faculty f2 = new Faculty("Priya", "Sharma", "priya.sharma@campus.edu",
                "9876543211", "EMP002", "Electronics", "Associate Professor");
        f2.setQualification("M.Tech in VLSI");
        f2.setExperienceYears(8);
        f2.setSpecialization("Embedded Systems");

        Faculty f3 = new Faculty("Anil", "Verma", "anil.verma@campus.edu",
                "9876543212", "EMP003", "Computer Science", "Assistant Professor");
        f3.setQualification("M.Tech in Software Engineering");
        f3.setExperienceYears(5);
        f3.setSpecialization("Web Technologies");

        facultyRepository.save(f1);
        facultyRepository.save(f2);
        facultyRepository.save(f3);

        // Load Courses
        Course c1 = new Course("CS101", "Data Structures & Algorithms",
                "Computer Science", 4, "Semester 3");
        c1.setDescription("Fundamental data structures and algorithm design techniques");
        c1.setFaculty(f1);
        c1.setMaxStudents(60);

        Course c2 = new Course("CS201", "Database Management Systems",
                "Computer Science", 4, "Semester 4");
        c2.setDescription("Relational databases, SQL, normalization and transactions");
        c2.setFaculty(f3);
        c2.setMaxStudents(60);

        Course c3 = new Course("CS301", "Operating Systems",
                "Computer Science", 3, "Semester 5");
        c3.setDescription("Process management, memory management and file systems");
        c3.setFaculty(f1);
        c3.setMaxStudents(55);

        Course c4 = new Course("EC101", "Digital Electronics",
                "Electronics", 4, "Semester 2");
        c4.setDescription("Boolean algebra, logic gates, combinational circuits");
        c4.setFaculty(f2);
        c4.setMaxStudents(50);

        courseRepository.save(c1);
        courseRepository.save(c2);
        courseRepository.save(c3);
        courseRepository.save(c4);

        // Load Students
        Student s1 = new Student("Ashish", "Reddy", "ashish.reddy@student.edu",
                "9876543220", "2024CS001", "Computer Science", "Semester 3");
        s1.setCgpa(8.5);
        s1.setAddress("Hyderabad, Telangana");

        Student s2 = new Student("Sneha", "Patel", "sneha.patel@student.edu",
                "9876543221", "2024CS002", "Computer Science", "Semester 3");
        s2.setCgpa(9.1);
        s2.setAddress("Secunderabad, Telangana");

        Student s3 = new Student("Rahul", "Singh", "rahul.singh@student.edu",
                "9876543222", "2024EC001", "Electronics", "Semester 2");
        s3.setCgpa(7.8);
        s3.setAddress("Warangal, Telangana");

        Student s4 = new Student("Pooja", "Nair", "pooja.nair@student.edu",
                "9876543223", "2024CS003", "Computer Science", "Semester 4");
        s4.setCgpa(8.9);
        s4.setAddress("Bangalore, Karnataka");

        Student s5 = new Student("Vikram", "Rao", "vikram.rao@student.edu",
                "9876543224", "2024EC002", "Electronics", "Semester 2");
        s5.setCgpa(7.2);
        s5.setAddress("Chennai, Tamil Nadu");

        studentRepository.save(s1);
        studentRepository.save(s2);
        studentRepository.save(s3);
        studentRepository.save(s4);
        studentRepository.save(s5);

        System.out.println("✅ Sample data loaded: 3 Faculty, 4 Courses, 5 Students");
    }
}
