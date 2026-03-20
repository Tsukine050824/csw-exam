package com.example.csw.service;

import com.example.csw.model.Employee;
import com.example.csw.repository.EmployeeRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
	private final EmployeeRepository employeeRepository;

	public EmployeeService(EmployeeRepository employeeRepository) {
		this.employeeRepository = employeeRepository;
	}

	// getEmployees: retrieve all employees in an array
	public List<Employee> getEmployees() {
		return employeeRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
	}

	// addEmployees: add a new employee record
	public Employee addEmployees(Employee employee) {
		// For "add", id should be auto-generated. If client sends an id anyway,
		// we protect against duplicates.
		if (employee.getId() != null && employeeRepository.existsById(employee.getId())) {
			throw new EmployeeAlreadyExistsException(employee.getId());
		}
		return employeeRepository.save(employee);
	}

	// updateEmployee: modify an existing employee record
	public Employee updateEmployee(Employee employee) {
		if (employee.getId() == null) {
			throw new IllegalArgumentException("id is required for update");
		}
		if (!employeeRepository.existsById(employee.getId())) {
			throw new EmployeeNotFoundException(employee.getId());
		}
		return employeeRepository.save(employee);
	}
}

