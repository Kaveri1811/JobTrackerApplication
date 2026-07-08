package com.JobApplicationTracker.jobtrackerbackend.dto;

import java.time.LocalDate;

import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobApplicationResponse {
     private Long id;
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
