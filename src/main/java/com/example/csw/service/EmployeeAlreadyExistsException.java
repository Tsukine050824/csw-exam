package com.example.csw.service;

public class EmployeeAlreadyExistsException extends RuntimeException {
	public EmployeeAlreadyExistsException(Long id) {
		super("Employee already exists for id=" + id);
	}
}

