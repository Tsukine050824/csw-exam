package com.example.csw.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class UiController {

	@GetMapping("/")
	public String index() {
		return "index";
	}

	@GetMapping("/add")
	public String add() {
		return "add";
	}

	@GetMapping("/update")
	public String update() {
		return "update";
	}
}

