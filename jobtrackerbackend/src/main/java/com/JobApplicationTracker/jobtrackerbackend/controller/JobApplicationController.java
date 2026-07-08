package com.JobApplicationTracker.jobtrackerbackend.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.JobApplicationTracker.jobtrackerbackend.dto.JobApplicationRequest;
import com.JobApplicationTracker.jobtrackerbackend.dto.JobApplicationResponse;
import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;
import com.JobApplicationTracker.jobtrackerbackend.service.JobApplicationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    // Create Job Application
    @PostMapping
    public JobApplicationResponse createApplication(
            @Valid @RequestBody JobApplicationRequest request,
            Authentication authentication
    ) {

        return jobApplicationService.createApplication(
                authentication.getName(),
                request
        );
    }

    // Get All Applications (Pagination + Sorting)
    @GetMapping
    public Page<JobApplicationResponse> getApplications(
            Authentication authentication,
            Pageable pageable
    ) {

        return jobApplicationService.getApplications(
                authentication.getName(),
                pageable
        );
    }

    // Update Application
    @PutMapping("/{applicationId}")
    public JobApplicationResponse updateApplication(
            @PathVariable Long applicationId,
            @Valid @RequestBody JobApplicationRequest request,
            Authentication authentication
    ) {

        return jobApplicationService.updateApplication(
                applicationId,
                authentication.getName(),
                request
        );
    }

    // Delete Application
    @DeleteMapping("/{applicationId}")
    public String deleteApplication(
            @PathVariable Long applicationId,
            Authentication authentication
    ) {

        jobApplicationService.deleteApplication(
                applicationId,
                authentication.getName()
        );

        return "Application deleted successfully";
    }

    // Search By Company
    @GetMapping("/search/company")
    public List<JobApplicationResponse> searchByCompany(
            Authentication authentication,
            @RequestParam String companyName
    ) {

        return jobApplicationService.searchByCompany(
                authentication.getName(),
                companyName
        );
    }

    // Search By Position
    @GetMapping("/search/position")
    public List<JobApplicationResponse> searchByPosition(
            Authentication authentication,
            @RequestParam String position
    ) {

        return jobApplicationService.searchByPosition(
                authentication.getName(),
                position
        );
    }

    // Search By Location
    @GetMapping("/search/location")
    public List<JobApplicationResponse> searchByLocation(
            Authentication authentication,
            @RequestParam String location
    ) {

        return jobApplicationService.searchByLocation(
                authentication.getName(),
                location
        );
    }

    // Filter By Status
    @GetMapping("/filter/status")
    public List<JobApplicationResponse> filterByStatus(
            Authentication authentication,
            @RequestParam ApplicationStatus status
    ) {

        return jobApplicationService.filterByStatus(
                authentication.getName(),
                status
        );
    }

}