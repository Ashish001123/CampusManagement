package com.autorabbit;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CampusManagementApplication {
    public static void main(String[] args) {
        SpringApplication.run(CampusManagementApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  Campus Management System - AutoRabbit");
        System.out.println("  Server: http://localhost:8080");
        System.out.println("  H2 Console: http://localhost:8080/h2-console");
        System.out.println("========================================\n");
    }
}
