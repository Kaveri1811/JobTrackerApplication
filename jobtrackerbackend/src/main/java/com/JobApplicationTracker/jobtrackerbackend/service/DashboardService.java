package com.JobApplicationTracker.jobtrackerbackend.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.JobApplicationTracker.jobtrackerbackend.entity.ApplicationStatus;
import com.JobApplicationTracker.jobtrackerbackend.entity.User;
import com.JobApplicationTracker.jobtrackerbackend.exception.UserNotFoundException;
import com.JobApplicationTracker.jobtrackerbackend.repositories.JobApplicationRepository;
import com.JobApplicationTracker.jobtrackerbackend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    public Map<String, Long> getStats(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with email: " + email));

        Long userId = user.getId();

        Map<String, Long> stats = new HashMap<>();

        stats.put(
                "totalApplications",
                jobApplicationRepository.countByUserId(userId)
        );

        stats.put(
                "applied",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.APPLIED
                )
        );

        stats.put(
                "technicalRound",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.TECHNICAL_ROUND
                )
        );

        stats.put(
                "hrRound",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.HR_ROUND
                )
        );

        stats.put(
                "managerialRound",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.MANAGERIAL_ROUND
                )
        );

        stats.put(
                "offerReceived",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.OFFER_RECEIVED
                )
        );

        stats.put(
                "selected",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.SELECTED
                )
        );

        stats.put(
                "rejected",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.REJECTED
                )
        );

        stats.put(
                "withdrawn",
                jobApplicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.WITHDRAWN
                )
        );

        return stats;
    }
}