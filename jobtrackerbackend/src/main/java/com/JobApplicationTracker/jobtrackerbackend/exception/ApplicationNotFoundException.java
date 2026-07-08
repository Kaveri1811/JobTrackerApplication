package com.JobApplicationTracker.jobtrackerbackend.exception;

public class ApplicationNotFoundException extends RuntimeException{
    public ApplicationNotFoundException(String message){
        super(message);
    }
}
