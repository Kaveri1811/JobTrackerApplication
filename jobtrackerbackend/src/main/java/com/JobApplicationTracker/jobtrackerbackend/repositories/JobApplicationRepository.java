package com.JobApplicationTracker.jobtrackerbackend.repositories;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;
import com.JobApplicationTracker.jobtrackerbackend.entity.JobApplications;

public interface  JobApplicationRepository extends JpaRepository<JobApplications, Long>{
        
    Page<JobApplications> findByUserId(
        Long userId,
        Pageable pageable
);

    List<JobApplications> findByUserIdAndStatus(
            Long userId,
            ApplicationStatus status
    );

    long countByUserId(Long userId);

    long countByUserIdAndStatus(
            Long userId,
            ApplicationStatus status
    );
    List<JobApplications> findByUserIdAndCompanyNameContainingIgnoreCase(
            Long userId,
            String companyName
    );

    List<JobApplications> findByUserIdAndPositionContainingIgnoreCase(
            Long userId,
            String position
    );

    List<JobApplications> findByUserIdAndLocationContainingIgnoreCase(
            Long userId,
            String location
    );

   
}
