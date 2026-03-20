package com.example.csw.controller;

import com.example.csw.model.Employee;
import com.example.csw.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/ws")
public class EmployeeWebServiceController {

	private final EmployeeService employeeService;

	public EmployeeWebServiceController(EmployeeService employeeService) {
		this.employeeService = employeeService;
	}

	@GetMapping("/getEmployees")
	public List<Employee> getEmployees() {
		return employeeService.getEmployees();
	}

	@PostMapping("/addEmployees")
	public ResponseEntity<Employee> addEmployees(@Valid @RequestBody Employee employee) {
		Employee created = employeeService.addEmployees(employee);
		return ResponseEntity.status(HttpStatus.CREATED).body(created);
	}

	@PutMapping("/updateEmployee")
	public ResponseEntity<Employee> updateEmployee(@Valid @RequestBody Employee employee) {
		Employee updated = employeeService.updateEmployee(employee);
		return ResponseEntity.ok(updated);
	}
}

