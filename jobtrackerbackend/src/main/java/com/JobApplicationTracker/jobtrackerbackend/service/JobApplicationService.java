package com.JobApplicationTracker.jobtrackerbackend.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.JobApplicationTracker.jobtrackerbackend.dto.JobApplicationRequest;
import com.JobApplicationTracker.jobtrackerbackend.dto.JobApplicationResponse;
import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;
import com.JobApplicationTracker.jobtrackerbackend.entity.JobApplications;
import com.JobApplicationTracker.jobtrackerbackend.entity.User;
import com.JobApplicationTracker.jobtrackerbackend.exception.ApplicationNotFoundException;
import com.JobApplicationTracker.jobtrackerbackend.exception.UserNotFoundException;
import com.JobApplicationTracker.jobtrackerbackend.repositories.JobApplicationRepository;
import com.JobApplicationTracker.jobtrackerbackend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    // ==============================
    // Common Helper Method
    // ==============================
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with email: " + email));
    }

    // ==============================
    // Create Job Application
    // ==============================
    public JobApplicationResponse createApplication(
            String email,
            JobApplicationRequest request) {

        User user = getUserByEmail(email);

        JobApplications application = JobApplications.builder()
                .companyName(request.getCompanyName())
                .position(request.getPosition())
                .location(request.getLocation())
                .jobLink(request.getJobLink())
                .recruiterName(request.getRecruiterName())
                .recruiterEmail(request.getRecruiterEmail())
                .salaryOffered(request.getSalaryOffered())
                .status(request.getStatus())
                .appliedDate(request.getAppliedDate())
                .notes(request.getNotes())
                .user(user)
                .build();

        return mapToResponse(jobApplicationRepository.save(application));
    }

    // ==============================
    // Get All Applications
    // ==============================
    public Page<JobApplicationResponse> getApplications(
            String email,
            Pageable pageable) {

        User user = getUserByEmail(email);

        return jobApplicationRepository
                .findByUserId(user.getId(), pageable)
                .map(this::mapToResponse);
    }

    // ==============================
    // Update Application
    // ==============================
    public JobApplicationResponse updateApplication(
            Long applicationId,
            String email,
            JobApplicationRequest request) {

        User user = getUserByEmail(email);

        JobApplications application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() ->
                        new ApplicationNotFoundException(
                                "Application not found with id: " + applicationId));

        if (!application.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to update this application");
        }

        application.setCompanyName(request.getCompanyName());
        application.setPosition(request.getPosition());
        application.setLocation(request.getLocation());
        application.setJobLink(request.getJobLink());
        application.setRecruiterName(request.getRecruiterName());
        application.setRecruiterEmail(request.getRecruiterEmail());
        application.setSalaryOffered(request.getSalaryOffered());
        application.setStatus(request.getStatus());
        application.setAppliedDate(request.getAppliedDate());
        application.setNotes(request.getNotes());

        return mapToResponse(jobApplicationRepository.save(application));
    }

    // ==============================
    // Delete Application
    // ==============================
    public void deleteApplication(
            Long applicationId,
            String email) {

        User user = getUserByEmail(email);

        JobApplications application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() ->
                        new ApplicationNotFoundException(
                                "Application not found with id: " + applicationId));

        if (!application.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to delete this application");
        }

        jobApplicationRepository.delete(application);
    }

    // ==============================
    // Search By Company
    // ==============================
    public List<JobApplicationResponse> searchByCompany(
            String email,
            String companyName) {

        User user = getUserByEmail(email);

        return jobApplicationRepository
                .findByUserIdAndCompanyNameContainingIgnoreCase(
                        user.getId(),
                        companyName)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // Search By Position
    // ==============================
    public List<JobApplicationResponse> searchByPosition(
            String email,
            String position) {

        User user = getUserByEmail(email);

        return jobApplicationRepository
                .findByUserIdAndPositionContainingIgnoreCase(
                        user.getId(),
                        position)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // Search By Location
    // ==============================
    public List<JobApplicationResponse> searchByLocation(
            String email,
            String location) {

        User user = getUserByEmail(email);

        return jobApplicationRepository
                .findByUserIdAndLocationContainingIgnoreCase(
                        user.getId(),
                        location)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // Filter By Status
    // ==============================
    public List<JobApplicationResponse> filterByStatus(
            String email,
            ApplicationStatus status) {

        User user = getUserByEmail(email);

        return jobApplicationRepository
                .findByUserIdAndStatus(
                        user.getId(),
                        status)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ==============================
    // Entity -> DTO Mapper
    // ==============================
    private JobApplicationResponse mapToResponse(JobApplications application) {

        return JobApplicationResponse.builder()
                .id(application.getId())
                .companyName(application.getCompanyName())
                .position(application.getPosition())
                .location(application.getLocation())
                .jobLink(application.getJobLink())
                .recruiterName(application.getRecruiterName())
                .recruiterEmail(application.getRecruiterEmail())
                .salaryOffered(application.getSalaryOffered())
                .status(application.getStatus())
                .appliedDate(application.getAppliedDate())
                .notes(application.getNotes())
                .build();
    }
}