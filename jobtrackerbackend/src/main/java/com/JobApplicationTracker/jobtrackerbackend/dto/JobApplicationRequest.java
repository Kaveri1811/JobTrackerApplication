package com.JobApplicationTracker.jobtrackerbackend.dto;

import java.time.LocalDate;

import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;

import lombok.Data;

@Data
public class JobApplicationRequest {

    private String companyName;

    private String position;

    private String location;

    private String jobLink;

    private String recruiterName;

    private String recruiterEmail;

    private Double salaryOffered;

    private ApplicationStatus status;

    private LocalDate appliedDate;

    private String notes;
}